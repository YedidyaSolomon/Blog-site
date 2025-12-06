import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import path from "path";
import { dirname } from "path";
import { fileURLToPath } from "url";
import AppError from "../utils/apperror.js";

const filename = fileURLToPath(import.meta.url);
const __dirname = dirname(filename);
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

// For JWT
export const userAuth = async (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader)
    return res.status(401).json({ error: "Authorization header missing" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Token missing" });

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;

    next();
  } catch (error) {
    return res
      .status(403)
      .json({ error: "Invalid token", details: error.message });
  }
};
export const Auth = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new AppError("Forbidden", 403));
    }
    next();
  };
};
// export const Auth = (...roles) => {
//   return (req, res, next) => {
//     if (roles.includes(req.user.roles)) {
//       next();
//     }
//     next(new AppError("Forbidden", 403));
//   };
// };
