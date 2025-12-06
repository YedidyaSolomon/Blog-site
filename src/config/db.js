import mongoose from "mongoose";

let dbConnection;

export async function createConnection() {
  try {
    dbConnection = await mongoose.connect(
      "mongodb://localhost:27017/newBlogDb"
    );
    console.log("database connected successfully");
    return dbConnection;
  } catch (err) {
    console.log("db connection error: ", err);
  }
}

export function getdb() {
  return dbConnection;
}
