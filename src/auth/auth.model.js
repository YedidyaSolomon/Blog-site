import mongoose from "mongoose";

const { Schema, model } = mongoose;

const authSchema = new Schema(
  {
    role: {
      type: String,
      enum: ["admin", "author"],
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timeStamps: true }
);

const UserserAuth = model("userAuth", authSchema);
export default UserserAuth;
