import { Router } from "express";
import {
    registerUser,
    loginUser,
    logoutUser,
} from "../auth/user.controller.js";
import { verifyJWT } from "./middleware.js";


const userRouter = Router();

userRouter.route("/register").post(registerUser);

userRouter.route("/login").post(loginUser);

userRouter.route("/logout").post(verifyJWT, logoutUser);

export default userRouter;