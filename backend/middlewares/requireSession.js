import AuthSession from "../models/authSession.model.js";
import { hashValue } from "../utils/sessionCrypto.js";
import env from "../config/env.js";

export const requireSession = async (req, res, next) => {
    try {
        const sessionId = req.cookies?.[env.sessionCookieName];

        if (!sessionId) {
            return res.status(401).json({
                success: false,
                authenticated: false,
                message: "Authentication required."
            });
        }

        const session = await AuthSession.findOne({
            sidHash: hashValue(sessionId),
            expiresAt: { $gt: new Date() }
        });

        if (!session) {
            res.clearCookie(env.sessionCookieName, {
                httpOnly: true,
                secure: env.sessionCookieSecure,
                sameSite: env.sessionCookieSameSite,
                path: "/"
            });

            return res.status(401).json({
                success: false,
                authenticated: false,
                message: "Session expired. Please log in again."
            });
        }

        req.auth = session.user;
        req.authSession = session;

        next();
    } catch (error) {
        console.error("[AUTH MIDDLEWARE ERROR]", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to verify authentication."
        });
    }
};