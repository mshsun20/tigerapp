import mongoose from "mongoose";
const { Schema, models, model } = mongoose;

const AuthSessionSchema = new Schema({
    sidHash: { type: String, required: true, unique: true, index: true },
    user: { sub: { type: String, required: true }, username: String, email: String, name: String, givenName: String, familyName: String },
    encryptedTokens: { type: String, required: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
    lastSeenAt: { type: Date, default: Date.now },
}, { timestamps: true, collection: "authsessions" });

const AuthSession = models.AuthSession || model("AuthSession", AuthSessionSchema);

export default AuthSession;
