import {
  create,
  update,
  removeBlog,
  viewBlogs,
  searchBlogsByTitle,
  searchBlogByauthor,
} from "./blog.controller.js";
import express from "express";
import { Auth, userAuth } from "../middleware/authUsers.js";

const blogRoute = express.Router();
blogRoute.post("/addblog", userAuth, Auth("author"), create);
blogRoute.patch("/update/:id", userAuth, Auth("author"), update);
blogRoute.delete("/delete/:id", userAuth, Auth("author"), removeBlog);
blogRoute.get("/viewall", viewBlogs);
blogRoute.get("/title", userAuth, Auth("author"), searchBlogsByTitle);
blogRoute.get("/author", userAuth, Auth("author"), searchBlogByauthor);
export default blogRoute;
