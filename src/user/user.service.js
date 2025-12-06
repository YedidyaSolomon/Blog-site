import UserRepository from "./user.repository.js";
import { hashPassword } from "../utils/passwordHash.js";
import AppError from "../utils/apperror.js";

export default class UserService {
  static async createNewUser(firstName, lastName, email, password, bio) {
    const existingUser = await UserRepository.findEmail(email);

    if (existingUser) {
      throw new AppError("User already exists. Please log in instead", 409);
    }
    password = await hashPassword(password);
    return await UserRepository.saveUser({
      firstName,
      lastName,
      email,
      password,
      bio,
    });
  }

  static async createAdmin(firstName, lastName, email, password) {
    const existingAdmin = await UserRepository.findEmail(email);
    if (existingAdmin) {
      throw new AppError("This email already exist", 409);
    }
    password = await hashPassword(password);

    return await UserRepository.saveAdmin({
      firstName,
      lastName,
      email,
      password,
    });
  }

  static async userdelete(id) {
    const user = await UserRepository.findId(id);
    if (!user) {
      throw new AppError("user doesn't exist", 404);
    }
    const deletedUser = await UserRepository.deleteUser(id);
    return deletedUser;
  }

  static async fetchAllusers() {
    const users = await UserRepository.finduser();
    console.log(users);
    return users;
  }
}
