import mongoose from "mongoose";

const { Schema, model } = mongoose;

const userSchema = new Schema(
  {
    _id: {
      type: mongoose.Schema.Types.ObjectId,
      auto: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    bio: {
      type: String,
    },
  },
  { timeStamps: true }
);

userSchema.index({ firstName: 1, lastName: 1 });
userSchema.index({ firstName: "text", lastName: "text" });

const User = model("user", userSchema);
export default User;
