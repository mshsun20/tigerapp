import express from "express";
const authRouter = express.Router();
import Auth from "../controllers/auth.controller.js";

/*
=========================================================
1. LOGIN INITIATION
GET /api/auth/login
=========================================================
*/
authRouter.get("/login", Auth.login);

/*
=========================================================
2. OIDC CALLBACK
GET /api/auth/callback
=========================================================
*/
authRouter.get("/callback", Auth.callback);

/*
=========================================================
3. SESSION VALIDATION
GET /api/auth/session
=========================================================
*/
authRouter.get("/session", Auth.session);

/*
=========================================================
4. LOGOUT
POST /api/auth/logout
=========================================================
*/
authRouter.post("/logout", Auth.logout);


export default authRouter;
