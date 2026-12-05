import * as oidc from "openid-client";
import env from "./env.js";

let oidcConfig = null;

export const initializeKeycloak = async () => {
    try {
        const issuer = new URL(env.keycloakIssuer);
        // console.log("[KEYCLOAK INITIALIZATION] Issuer Details:", issuer);

        oidcConfig = await oidc.discovery(issuer, env.keycloakClientId, env.keycloakClientSecret);
        console.log("[KEYCLOAK INITIALIZATION] OIDC Configuration:", oidcConfig);

        const metadata = oidcConfig.serverMetadata();
        console.log("[KEYCLOAK INITIALIZATION] Server Metadata:", metadata);

        if (metadata.issuer !== env.keycloakIssuer) {
            throw new Error("Keycloak issuer does not match configured issuer.");
        }

        if (!metadata.code_challenge_methods_supported?.includes("S256")) {
            throw new Error("Keycloak does not advertise PKCE S256 support.");
        }

        if (!metadata.end_session_endpoint) {
            throw new Error("Keycloak discovery has no end_session_endpoint.");
        }

        console.log("--------------------------------------------");
        console.log("Keycloak OIDC initialized successfully.");
        console.log("Issuer:", metadata.issuer);
        console.log("Client ID:", env.keycloakClientId);
        console.log("PKCE:", "S256");
        console.log("--------------------------------------------");

        return oidcConfig;
    } catch (error) {
        oidcConfig = null;
        console.error("[KEYCLOAK INITIALIZATION ERROR]", error.message);
        throw error;
    }
};

export const getOidcConfig = () => {
    if (!oidcConfig) {
        throw new Error("Keycloak OIDC has not been initialized.");
    }

    return oidcConfig;
};

export { oidc };
