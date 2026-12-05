import dotenv from "dotenv";
dotenv.config({ quiet: true });

const requiredEnvVariables = [
    "NODE_ENV",
    "PORT_PRD",
    "PORT_QAS",
    "PORT_DEV",
    "API_USR",
    "API_PSS",
    "APP_URL_PRD",
    "APP_URL_QAS",
    "APP_URL_DEV",
    "ADMIN_URL_PRD",
    "ADMIN_URL_QAS",
    "ADMIN_URL_DEV",
    "API_URL_PRD",
    "API_URL_QAS",
    "API_URL_DEV",
    "DB_NAME_PRD",
    "DB_NAME_QAS",
    "DB_NAME_DEV",
    "ONLN_DBURL_PRD",
    "ONLN_DBURL_QAS",
    "ONLN_DBURL_DEV",
    "JWT_ACCESS_SECRET",
    "JWT_REFRESH_SECRET",
    "JWT_CHALLENGE_SECRET",
    "ACCESS_EXP_PRD",
    "ACCESS_EXP_QAS",
    "ACCESS_EXP_DEV",
    "REFRESH_EXP_PRD",
    "REFRESH_EXP_QAS",
    "REFRESH_EXP_DEV",
    "CHALLENGE_EXP_PRD",
    "CHALLENGE_EXP_QAS",
    "CHALLENGE_EXP_DEV",
    "KEYCLOAK_ISSUER",
    "KEYCLOAK_CLIENT_ID",
    "KEYCLOAK_CLIENT_SECRET",
    "KEYCLOAK_CALLBACK_URL",
    "SESSION_COOKIE_NAME",
    "SESSION_ENCRYPTION_KEY",
    "ANTHROPIC_API_KEY",
    "CLAUDE_MODEL",
    "CLAUDE_MAX_TOKENS",
    "UPLD_COUNT",
    "UPLD_SIZE_MB",
];

for (const envVar of requiredEnvVariables) {
    if (!process.env[envVar]) {
        console.error(`Error: Environment variable '${envVar}' is not set`);
        process.exit(1);
    }
}

const nodeEnv = process.env.NODE_ENV || "development";
const defaultPort = nodeEnv === "production"
? parseInt(process.env.PORT_PRD, 10)
: nodeEnv === "quality"
? parseInt(process.env.PORT_QAS, 10)
: parseInt(process.env.PORT_DEV, 10);

const apiUser = process.env.API_USR;
const apiPass = process.env.API_PSS;

const appUrl = nodeEnv === "production"
? process.env.APP_URL_PRD
: nodeEnv === "quality"
? process.env.APP_URL_QAS
: process.env.APP_URL_DEV;

const adminUrl = nodeEnv === "production"
? process.env.ADMIN_URL_PRD
: nodeEnv === "quality"
? process.env.ADMIN_URL_QAS
: process.env.ADMIN_URL_DEV;

const apiUrl = nodeEnv === "production"
? process.env.API_URL_PRD
: nodeEnv === "quality"
? process.env.API_URL_QAS
: process.env.API_URL_DEV;

const dbName = nodeEnv === "production"
? process.env.DB_NAME_PRD
: nodeEnv === "quality"
? process.env.DB_NAME_QAS
: process.env.DB_NAME_DEV;

const dbUrl = nodeEnv === "production"
? `${process.env.ONLN_DBURL_PRD}`
: nodeEnv === "quality"
? `${process.env.ONLN_DBURL_QAS}`
: `${process.env.ONLN_DBURL_DEV}`

const jwtAccessSecret = process.env.JWT_ACCESS_SECRET;
const jwtRefreshSecret = process.env.JWT_REFRESH_SECRET;
const jwtChallengeSecret = process.env.JWT_CHALLENGE_SECRET;

const accessTokenExpiry = nodeEnv === "production"
? process.env.ACCESS_EXP_PRD
: nodeEnv === "quality"
? process.env.ACCESS_EXP_QAS
: process.env.ACCESS_EXP_DEV;

const refreshTokenExpiry = nodeEnv === "production"
? process.env.REFRESH_EXP_PRD
: nodeEnv === "quality"
? process.env.REFRESH_EXP_QAS
: process.env.REFRESH_EXP_DEV;

const challengeTokenExpiry = nodeEnv === "production"
? process.env.CHALLENGE_EXP_PRD
: nodeEnv === "quality"
? process.env.CHALLENGE_EXP_QAS
: process.env.CHALLENGE_EXP_DEV;


const sessionEncryptionKey = Buffer.from(process.env.SESSION_ENCRYPTION_KEY, "base64");

if (sessionEncryptionKey.length !== 32) {
    console.error("SESSION_ENCRYPTION_KEY must decode to exactly 32 bytes.");
    process.exit(1);
}

if (nodeEnv === "production" && process.env.SESSION_COOKIE_SECURE !== "true") {
    console.error("SESSION_COOKIE_SECURE must be true in production.");
    process.exit(1);
}

const sessionTtlDays = Number(process.env.SESSION_TTL_DAYS || 7);
const oidcTransactionTtlMinutes = Number(process.env.OIDC_TRANSACTION_TTL_MINUTES || 10);

if (!Number.isInteger(sessionTtlDays) || sessionTtlDays < 1) {
    throw new Error("SESSION_TTL_DAYS must be a positive integer.");
}

if (!Number.isInteger(oidcTransactionTtlMinutes) ||
    oidcTransactionTtlMinutes < 1) {
    throw new Error("OIDC_TRANSACTION_TTL_MINUTES must be a positive integer.");
}

const uploadCount = process.env.UPLD_COUNT
? parseInt(process.env.UPLD_COUNT) : 10

const uploadSize = process.env.UPLD_SIZE_MB
? parseInt(process.env.UPLD_SIZE_MB) : 20

const env = {
    nodeEnv: nodeEnv,
    apiUsr: apiUser,
    apiPss: apiPass,
    appUrl: appUrl,
    adminUrl: adminUrl,
    apiUrl: apiUrl,
    port: defaultPort,
    dbName: dbName,
    dbUrl: dbUrl,
    accessExpiry: accessTokenExpiry,
    refreshExpiry: refreshTokenExpiry,
    challengeExpiry: challengeTokenExpiry,
    jwtAccess: jwtAccessSecret,
    jwtRefresh: jwtRefreshSecret,
    jwtChallenge: jwtChallengeSecret,

    // Keycloak
    keycloakIssuer: process.env.KEYCLOAK_ISSUER,
    keycloakClientId: process.env.KEYCLOAK_CLIENT_ID,
    keycloakClientSecret: process.env.KEYCLOAK_CLIENT_SECRET,
    keycloakCallbackUrl: process.env.KEYCLOAK_CALLBACK_URL,
    // Session
    sessionCookieName: process.env.SESSION_COOKIE_NAME,
    sessionEncryptionKey,
    sessionTtlDays,
    sessionCookieSecure: process.env.SESSION_COOKIE_SECURE === "true",
    sessionCookieSameSite: process.env.SESSION_COOKIE_SAME_SITE || "lax",
    // OIDC transaction
    oidcTransactionTtlMinutes,
    oidcBrowserCookieName: process.env.OIDC_BROWSER_COOKIE_NAME || "__Host-tigerapp.oidc",

    anthropicApiKey: process.env.ANTHROPIC_API_KEY,
    claudeModel: process.env.CLAUDE_MODEL || "claude-sonnet-5",
    claudeMaxTokens: process.env.CLAUDE_MAX_TOKENS ? parseInt(process.env.CLAUDE_MAX_TOKENS, 10) : 1000,
    uploadCount,
    uploadSize,
};

export default env;