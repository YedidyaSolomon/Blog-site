import User from "./user.model.js";
import UserserAuth from "../auth/auth.model.js";
export default class UserRepository {
  static async saveUser(userdata) {
    const user = new User(userdata);
    const savedUser = await user.save();

    const userauth = new UserserAuth({
      userId: savedUser._id,
      email: userdata.email,
      password: userdata.password,
      role: "author",
    });

    const savedauth = await userauth.save();
    return { savedauth, savedUser };
  }

  //create admin
  static async saveAdmin(adminData) {
    const admin = new User(adminData);
    const savedAdmin = await admin.save();

    const adminAuth = new UserserAuth({
      userId: savedAdmin._id,
      email: adminData.email,
      password: adminData.password,
      role: "admin",
    });
    const saveAuth = await adminAuth.save();
    return { saveAuth, savedAdmin };
  }

  static async findId(_id) {
    const use = await User.findById(_id);

    return use;
  }

  static async deleteUser(id) {
    return await User.findByIdAndDelete({ _id: id });
  }

  static async finduser() {
    const user = await User.find();
    return user;
  }

  static async findEmail(email) {
    return await UserserAuth.findOne({ email });
  }
}
