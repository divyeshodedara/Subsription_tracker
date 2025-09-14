import { Router } from "express";
import { signIn, signUP } from "../controllers/auth.controller.js";

const authRoutes = Router();

authRoutes.post("/sign-up",signUP)
authRoutes.post("/sign-in", signIn)
authRoutes.post("/sign-out", (req,res) => res.send({ title : "sign out" }))

export default authRoutes;