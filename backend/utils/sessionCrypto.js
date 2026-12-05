
import {
    createCipheriv,
    createDecipheriv,
    createHash,
    randomBytes,
    timingSafeEqual
} from "crypto";
import env from "../config/env.js";

const ALGORITHM = "aes-256-gcm";

export const encryptText = (plainText) => {
    const iv = randomBytes(12);
    const cipher = createCipheriv(ALGORITHM, env.sessionEncryptionKey, iv);

    const encrypted = Buffer.concat([
        cipher.update(String(plainText), "utf8"),
        cipher.final()
    ]);

    const authTag = cipher.getAuthTag();

    return [
        iv.toString("base64url"),
        authTag.toString("base64url"),
        encrypted.toString("base64url")
    ].join(".");
};

export const decryptText = (encryptedText) => {
    const [ivString, authTagString, encryptedString] = encryptedText.split(".");
    if (!ivString || !authTagString || !encryptedString) {
        throw new Error("Invalid encrypted data format.");
    }

    const decipher = createDecipheriv(ALGORITHM, env.sessionEncryptionKey, Buffer.from(ivString, "base64url"));
    decipher.setAuthTag(Buffer.from(authTagString, "base64url"));
    const decrypted = Buffer.concat([
        decipher.update(Buffer.from(encryptedString, "base64url")),
        decipher.final()
    ]);

    return decrypted.toString("utf8");
};

export const hashValue = (value) => {
    return createHash("sha256").update(String(value)).digest("hex");
};

export const secureCompare = (first, second) => {
    if (typeof first !== "string" || typeof second !== "string") return false;

    const firstBuffer = Buffer.from(first);
    const secondBuffer = Buffer.from(second);

    if (firstBuffer.length !== secondBuffer.length) return false;

    return timingSafeEqual(firstBuffer, secondBuffer);
};
