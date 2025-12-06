import Blog from "./blog.model.js";
import User from "../user/user.model.js";

export default class BlogRepository {
  // saves the blog in db
  static async newBlog(blogData) {
    const createBlog = new Blog(blogData);

    const saveBlog = await createBlog.save();

    return saveBlog;
  }
  //find user data from db
  static async findUser(id) {
    const user = await User.findById(id);
    return user;
  }

  // Fetches the user's first and last name by ID and returns the full name.

  static async findId(id) {
    const user = await User.findById(id).select("firstName lastName");

    if (!user) {
      console.log(`the user with this id ${id} doesn't exist`);
      return null;
    }
    const authorName = `${user.firstName} ${user.lastName}`;

    return authorName;
  }
  //find author full name
  static async findBlogAuthor() {
    const author = await Blog.find().select();
    console.log("authors: ", author);
  }

  static async findAllBlogs() {
    return await Blog.find()
      .select("title content comment -_id")
      .populate("author", " firstName lastName -_id");
  }

  static async searchByTitle(title) {
    const blogs = await Blog.find(
      { title: { $regex: title, $options: "i" } }, // query
      { _id: 0, createdAt: 0, updatedAt: 0 } // projection
    ).populate("author", "firstName lastName -_id"); // populate author

    return blogs;
  }

  // static async searchByAuthor(author) {
  //   const authorName = Blog.find().populate(
  //     "author",
  //     "firstName lastName -_id"
  //   );
  //   return authorName;
  // }
  static async searchByAuthor(authorName) {
    // Step 1: find matching users
    const users = await User.find({
      $or: [{ firstName: { $regex: authorName, $options: "i" } }],
    }).select("_id");

    const userIds = users.map((u) => u._id);

    // Step 2: find blogs by these users
    const blogs = await Blog.find({ author: { $in: userIds } })
      .populate("author", "firstName lastName -_id")
      .select("title content comment");

    return blogs;
  }

  //fetch blogs by their id
  static async findBlogId(id) {
    const blogId = await Blog.findById(id);
    return blogId;
  }

  static async updateBlog(blogId, updatedData) {
    const options = { new: true };
    return await Blog.findByIdAndUpdate(blogId, updatedData, options);
  }

  static async delet(id) {
    const deletedBlog = await Blog.findOneAndDelete({ _id: id });
    return deletedBlog;
  }

  //find the updated data and log in service file
  static async findData(id) {
    return await Blog.find(id);
  }
}
