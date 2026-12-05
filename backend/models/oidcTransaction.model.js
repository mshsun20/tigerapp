import mongoose from "mongoose";
const { Schema, models, model } = mongoose;

const OidcTransactionSchema = new Schema({
    stateHash: { type: String, required: true, unique: true, index: true },
    browserBindingHash: { type: String, required: true },
    nonce: { type: String, required: true },
    encryptedCodeVerifier: { type: String, required: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } }
}, { timestamps: true, collection: "oidctransactions" });

const OidcTransaction = models.oidcTransaction || model("OidcTransaction", OidcTransactionSchema);

export default OidcTransaction;
