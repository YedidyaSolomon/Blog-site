import AuthRepository from "../auth/auth.repository.js";
import UserRepository from "../user/user.repository.js";
import AppError from "../utils/apperror.js";
import Blog from "./blog.model.js";
import BlogRepository from "./blog.repository.js";

export default class BlogService {
  static async createBlog(title, content, authorId) {
    const author = await UserRepository.findId(authorId);

    // console.log("this is the user id from the blogservice: ", authorId);
    // //const user = await BlogRepository.findUser(authorId);
    // console.log("author: ", author);
    if (!author) {
      throw new AppError("author not found", 404);
    }
    const blog = await BlogRepository.newBlog({
      title,
      content,
      author: author._id,
    });
    return { author, blog };
  }

  //This function updates blog by use
  static async updateBlog(blogId, userId, newData) {
    console.log("start updating.....");
    const blog = await BlogRepository.findBlogId(blogId);
    if (!blog) {
      throw new AppError("blog not found", 404);
    }
    console.log("authoor is: ", blog.author);
    if (blog.author.toString() !== userId.toString()) {
      throw new AppError("You are not allowed to update this blog", 403);
    }
    const updatedInfo = await BlogRepository.updateBlog(blogId, newData);
    console.log("updated data: ", await BlogRepository.findData(blog._id));

    return updatedInfo;
  }

  static async deleteBlog(blogid, userId) {
    console.log("delete blog........");
    const blog = await BlogRepository.findBlogId(blogid);
    if (!blog) {
      throw new AppError("blog doesn't exist");
    }
    console.log("author id", blog.author);
    if (blog.author.toString() !== userId.toString()) {
      throw new AppError("You are not allowed to delete this blog", 403);
    }
    const deletedBlog = await BlogRepository.delet(blogid);
    console.log("deleted blog: ", deletedBlog);

    return deletedBlog;
  }
  static async viewBlogs() {
    const blogs = await BlogRepository.findAllBlogs();
    //const author = await BlogRepository.findBlogAuthor();

    console.log("all blogs: ", blogs);
    return blogs;
  }

  static async searchBlog(title) {
    const blogTitle = await BlogRepository.searchByTitle(title);
    if (!blogTitle) {
      throw new AppError("blog doesn't exist", 404);
    }

    return blogTitle;
  }

  static async searchAuthor(author) {
    const authorBlog = await BlogRepository.searchByAuthor(author);
    if (!authorBlog) {
      throw new AppError("author soesn't exist", 404);
    }
    return authorBlog;
  }
}
