import { authController } from "./auth.controller.js";
import express from "express";

const autRouter = express.Router();
autRouter.post("/login", authController);

export default autRouter;
