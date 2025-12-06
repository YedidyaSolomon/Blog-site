import UserserAuth from "./auth.model.js";

export default class AuthRepository {
  static async checkEmail(email) {
    return await UserserAuth.findOne({ email });
  }

  static async findPassword(password) {
    return await UserserAuth.findOne({ password });
  }

  static async findById(id) {
    return await UserserAuth.findById(id);
  }

  static async populateAuthor() {}
}
