import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import path from "path";
import { dirname } from "path";
import { fileURLToPath } from "url";

const filename = fileURLToPath(import.meta.url);
const __dirname = dirname(filename);
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

// Optional: check if SECRET_KEY is loaded
if (!process.env.SECRET_KEY) {
  throw new Error("SECRET_KEY not defined in .env!");
}

export async function generateToken(user) {
  const payloadData = {
    _id: user._id,
    email: user.email,
    role: user.role,
  };

  const token = jwt.sign(payloadData, process.env.SECRET_KEY, {
    expiresIn: "1h",
  });
  return token;
}
