import express from "express";
const router=express.Router();
import { registerUser, loginUser, getUserProfile } from "../controller/user.controller.js";
import { isAuth } from "../middleware/isAuth.js";
router.post("/user/register",registerUser)
router.post("/user/login",loginUser)
router.get("/user/profile",isAuth,getUserProfile)
export default router;