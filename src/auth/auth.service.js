import { comparePassword } from "../utils/passwordHash.js";
import { generateToken } from "../utils/generateToken.js";
import AuthRepository from "./auth.repository.js";
import AppError from "../utils/apperror.js";

export default class AuthService {
  static async getaccessToken(email, password) {
    const user = await AuthRepository.checkEmail(email);

    const hashedPassword = user.password;
    const correctPassword = await comparePassword(password, hashedPassword);

    if (!user) {
      throw new AppError("email doesn't existing", 404);
    }

    if (!correctPassword) {
      throw new AppError("incorrect Password", 401);
    }

    const generatedToken = await generateToken({
      _id: user.userId,
      email: user.email,
      role: user.role,
    });

    console.log("Generated Token Payload:", {
      _id: user.userId,
      email: user.email,
      role: user.role,
    });
    return { generatedToken, user };
  }

  // static async findEmail(email) {
  //   return await AuthRepository.checkEmail(email);
  // }
  // static async userPassword(password) {
  //   return await AuthRepository.findPassword(password);
  // }

  // static async checkPassword(email, password) {
  //   const user = await AuthRepository.checkEmail(email);
  //   //console.log("userId: ", user._id)
  //   const validPass = await comparePassword(password, user.password);

  //   if (!user) {
  //     throw new AppError("email doesn't exist");
  //   }
  //   if (!validPass) {
  //     throw new AppError("the password u entered is not correct");
  //   }

  //   return validPass;
  // }

  // static async getacessToken(email) {
  //   const generatedToken = await generateToken({
  //     _id: user.userId,
  //     email: user.email,
  //     role: user.role,
  //   });

  //   console.log("Generated Token Payload:", {
  //     _id: user._id,
  //     email: user.email,
  //     role: user.role,
  //   });
  //   return generatedToken
  // }
}
// export async function authenticateUser(email, password){

//     const useremail = await repoData.checkEmail(email)
//     const userpassword = await repoData.checkPassword(password)

//   const checkPassword = comparePassword(password, userpassword )

// }
