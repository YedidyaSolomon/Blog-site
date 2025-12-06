import {
  createUser,
  newAdmin,
  deleteUser,
  viewAllUsers,
} from "./user.controller.js";
import { Auth, userAuth } from "../middleware/authUsers.js";
import express from "express";

const createUserRouter = express.Router();
createUserRouter.post("/signup", createUser);
createUserRouter.post("/register", newAdmin);
createUserRouter.delete("/delete/:id", userAuth, Auth("admin"), deleteUser);
createUserRouter.get("/getAll", userAuth, Auth("admin"), viewAllUsers);

export default createUserRouter;
