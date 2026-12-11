import AuthSession from "../models/authSession.model.js";
import OidcTransaction from "../models/oidcTransaction.model.js";
import env from "../config/env.js";
import { randomBytes } from "crypto";
import { encryptText, decryptText, hashValue } from "../utils/sessionCrypto.js";
import { getOidcConfig, oidc } from "../config/keycloak.js";



const SESSION_COOKIE = env.sessionCookieName;
const BROWSER_COOKIE = env.oidcBrowserCookieName;
const SESSION_TTL_MS = env.sessionTtlDays * 24 * 60 * 60 * 1000;
const TRANSACTION_TTL_MS = env.oidcTransactionTtlMinutes * 60 * 1000;


// reusable functions

const cookieOptions = {
    httpOnly: true,
    secure: env.sessionCookieSecure,
    sameSite: env.sessionCookieSameSite,
    path: "/"
};

const setSessionCookie = (res, value) => {
    res.cookie(SESSION_COOKIE, value, {
        ...cookieOptions,
        maxAge: SESSION_TTL_MS
    });
};

const clearSessionCookie = (res) => {
    res.clearCookie(SESSION_COOKIE, cookieOptions);
};

const clearBrowserCookie = (res) => {
    res.clearCookie(BROWSER_COOKIE, cookieOptions);
};

const getSafeUser = (claims) => ({
    sub: claims.sub,
    username: claims.preferred_username || null,
    email: claims.email || null,
    name: claims.name || null,
    givenName: claims.given_name || null,
    familyName: claims.family_name || null
});

const getStoredSession = async (req) => {
    const sessionId = req.cookies?.[SESSION_COOKIE];

    if (!sessionId) {
        return null;
    }

    return AuthSession.findOne({
        sidHash: hashValue(sessionId),
        expiresAt: { $gt: new Date() }
    });
};



// handler functions

export const login = async (req, res) => {
    try {
        const config = getOidcConfig();
        let browserBinding = req.cookies?.[BROWSER_COOKIE];

        if (!browserBinding) {
            browserBinding = randomBytes(32).toString("base64url");
        }

        res.cookie(BROWSER_COOKIE, browserBinding, {
            ...cookieOptions,
            maxAge: TRANSACTION_TTL_MS
        });

        const state = oidc.randomState();
        const nonce = oidc.randomNonce();
        const codeVerifier = oidc.randomPKCECodeVerifier();
        const codeChallenge = await oidc.calculatePKCECodeChallenge(codeVerifier);

        await OidcTransaction.create({
            stateHash: hashValue(state),
            browserBindingHash: hashValue(browserBinding),
            nonce,
            encryptedCodeVerifier: encryptText(codeVerifier),
            expiresAt: new Date(Date.now() + TRANSACTION_TTL_MS)
        });

        const authorizationUrl = oidc.buildAuthorizationUrl(
            config,
            {
                redirect_uri: env.keycloakCallbackUrl,
                response_type: "code",
                scope: "openid profile email",
                // Always display the Keycloak login screen
                prompt: "login",
                state,
                nonce,
                code_challenge: codeChallenge,
                code_challenge_method: "S256"
            }
        );

        return res.redirect(authorizationUrl.href);
    } catch (error) {
        console.error("[OIDC LOGIN ERROR]", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to initiate authentication."
        });
    }
}

export const callback = async (req, res) => {
    try {
        const config = getOidcConfig();

        const state = req.query.state;

        if (typeof state !== "string" || !state) {
            return res.status(400).send("Invalid authentication response: state is missing.");
        }

        if (req.query.error) {
            return res.status(401).send("Keycloak authentication was not completed.");
        }

        const browserBinding = req.cookies?.[BROWSER_COOKIE];
        if (!browserBinding) {
            return res.status(400).send("Authentication transaction expired. Please log in again.");
        }

        /*
         * Atomically consume the transaction.
         * A second callback using the same state cannot reuse it.
         */
        const transaction = await OidcTransaction.findOneAndDelete({
            stateHash: hashValue(state),
            browserBindingHash: hashValue(browserBinding),
            expiresAt: { $gt: new Date() }
        });

        if (!transaction) {
            return res.status(400).send("Invalid or expired authentication transaction.");
        }

        const codeVerifier = decryptText(transaction.encryptedCodeVerifier);
        /*
         * Build the public callback URL.
         * Do not use the internal HTTP URL behind Apache.
         */
        const callbackUrl = new URL(req.originalUrl, env.appUrl);
        const tokens = await oidc.authorizationCodeGrant(
            config,
            callbackUrl,
            {
                pkceCodeVerifier: codeVerifier,
                expectedState: state,
                expectedNonce: transaction.nonce,
                idTokenExpected: true
            }
        );

        const claims = tokens.claims();

        if (!claims?.sub || !tokens.id_token) {
            throw new Error("Required ID token claims are missing.");
        }

        const sessionId = randomBytes(32).toString("base64url");

        const tokenPayload = {
            access_token: tokens.access_token || null,
            refresh_token: tokens.refresh_token || null,
            id_token: tokens.id_token,
            token_type: tokens.token_type || null,
            expires_in: tokens.expires_in || null,
            scope: tokens.scope || null
        };

        await AuthSession.create({
            sidHash: hashValue(sessionId),
            user: getSafeUser(claims),
            encryptedTokens: encryptText(JSON.stringify(tokenPayload)),
            expiresAt: new Date(Date.now() + SESSION_TTL_MS),
            lastSeenAt: new Date()
        });

        setSessionCookie(res, sessionId);
        return res.redirect(env.appUrl);
    } catch (error) {
        console.error("[OIDC CALLBACK ERROR]", error.message);
        return res.status(401).send("Authentication failed. Please try logging in again.");
    }
}

export const session = async (req, res) => {
    try {
        const session = await getStoredSession(req);

        if (!session) {
            clearSessionCookie(res);
            return res.status(200).json({ success: true, authenticated: false, user: null });
        }

        return res.status(200).json({ success: true, authenticated: true, user: session.user });
    } catch (error) {
        console.error("[SESSION VALIDATION ERROR]", error.message);
        return res.status(500).json({ success: false, authenticated: false, message: "Unable to validate session."});
    }
}

export const logout = async (req, res) => {
    try {
        /*
         * Validate Origin to prevent cross-site logout requests.
         */
        const origin = req.get("origin");

        if (!origin || new URL(origin).origin !== new URL(env.appUrl).origin) {
            return res.status(403).json({ success: false, message: "Invalid request origin." });
        }

        const session = await getStoredSession(req);

        let idToken = null;

        if (session) {
            const tokenPayload = JSON.parse(decryptText(session.encryptedTokens));
            idToken = tokenPayload.id_token;
            await AuthSession.deleteOne({ _id: session._id });
        }

        clearSessionCookie(res);
        clearBrowserCookie(res);

        const config = getOidcConfig();

        const logoutParameters = {
            post_logout_redirect_uri: env.appUrl
        };

        if (idToken) {
            logoutParameters.id_token_hint = idToken;
        }

        const logoutUrl = oidc.buildEndSessionUrl(config, logoutParameters);

        return res.status(200).json({ success: true, logoutUrl: logoutUrl.href });
    } catch (error) {
        console.error("[LOGOUT ERROR]", error.message);
        return res.status(500).json({success: false, message: "Unable to complete logout."});
    }
}

const Auth = {
    login,
    callback,
    session,
    logout
};
export default Auth;
