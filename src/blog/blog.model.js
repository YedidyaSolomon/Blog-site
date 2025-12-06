import mongoose from "mongoose";

const { Schema, model } = mongoose;

const blogSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    rating: {
      type: Number,
    },
    comment: [
      {
        user: {
          type: Schema.Types.ObjectId,
          ref: "user",
        },
        message: {
          type: String,
        },
      },
    ],
  },
  { timestamps: true }
);

blogSchema.index({ title: "text" });

const Blog = model("blog", blogSchema);
export default Blog;
