import AppError from "../utils/apperror.js";
import BlogService from "./blog.service.js";

export async function create(req, res, next) {
  try {
    const userID = req.user._id;

    const { title, content } = req.body;

    if ((!title, !content)) {
      throw new AppError("this fieldss are required", 400);
    }

    const { author, blog } = await BlogService.createBlog(
      title,
      content,
      userID
    );

    res.status(200).json({
      message: "new Blog added successfully",
      author: author,
      title: blog.title,
      content: blog.content,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
}

export async function update(req, res, next) {
  try {
    const user = req.user._id;
    const { id } = req.params;
    const { newData } = req.body;
    console.log("Blog Id: ", id);
    console.log("neew data: ", newData);

    if (!newData) {
      throw new AppError("this fields are required", 400);
    }

    const updateBlog = await BlogService.updateBlog(id, user, newData);

    res.status(200).json({
      updatedData: updateBlog,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
}

export async function removeBlog(req, res, next) {
  try {
    const { id } = req.params;
    console.log("blog ID: ", id);
    const user = req.user;
    console.log("user Id: ", user._id);
    const blog = await BlogService.deleteBlog(id, user._id);

    res
      .status(200)
      .json({ message: `Blog with this Id ${id} deleted successfully`, blog });
  } catch (error) {
    console.log(error);
    next(error);
  }
}

export async function viewBlogs(req, res) {
  const blog = await BlogService.viewBlogs();
  res.status(200).json({ message: "all blogs", blog });
}

export async function searchBlogsByTitle(req, res, next) {
  try {
    h;
    const { title } = req.query;

    if (!title) {
      res.status(400).json({ message: "missing fields" });
    }

    const blog = await BlogService.searchBlog(title);
    res.status(200).json({ blogs: blog });
  } catch (error) {
    console.log(error);
    next(error);
  }
}
export async function searchBlogByauthor(req, res, next) {
  try {
    const { author } = req.query;
    if (!author) {
      res.status(400).json({ message: "missing fields" });
    }

    const blog = await BlogService.searchAuthor(author);
    res.status(200).json({ blogs: blog });
  } catch (error) {
    console.log(error);
    next(error);
  }
}
