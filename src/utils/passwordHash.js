import bcrypt from "bcrypt";

export async function hashPassword(password) {
  try {
    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(password, salt);
    console.log("hashed Password: ", hashedPassword);
    return hashedPassword;
  } catch (err) {
    console.log("error when hashing password: ", err);
  }
}

export async function comparePassword(password, hashedPassword) {
  try {
    const isMatch = await bcrypt.compare(password, hashedPassword);
    return isMatch;
  } catch (err) {
    throw new Error("connection failed:", err);
  }
}
//hashPassword("222");
