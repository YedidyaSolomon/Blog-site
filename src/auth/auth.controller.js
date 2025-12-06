import AuthService from "./auth.service.js";

export async function authController(req, res, next) {
  try {
    const { email, password } = req.body;

    const { generatedToken, user } = await AuthService.getaccessToken(
      email,
      password
    );
    // console.log("user token: ", generatedToken);
    res.status(200).json({
      message: "login successfull",
      accessToken: generatedToken,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
}
