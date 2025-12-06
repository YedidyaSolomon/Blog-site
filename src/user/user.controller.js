import AppError from "../utils/apperror.js";
import UserService from "./user.service.js";

export async function createUser(req, res, next) {
  try {
    const { firstName, lastName, email, password, bio } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(401).json({ message: "all fields are required" });
    }

    const user = await UserService.createNewUser(
      firstName,
      lastName,
      email,
      password,
      bio
    );
    return res.status(201).json({
      message: "user created successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
}

export async function newAdmin(req, res, next) {
  try {
    const { firstName, lastName, email, password } = req.body;

    if ((!firstName, !lastName, !email, !password)) {
      res.status(401).json({ message: "All fields are required" });
    }

    const admin = await UserService.createAdmin(
      firstName,
      lastName,
      email,
      password
    );

    return res
      .status(200)
      .json({ message: "admin created successfuly", admin });
  } catch (error) {
    console.log(error);
    next(error);
  }
}

export async function deleteUser(req, res, next) {
  try {
    const { id } = req.params;
    const user = await UserService.userdelete(id);
    res.status(200).json({ message: "user deleted successfuly", user });
  } catch (error) {
    console.log(error);
    next(error);
  }
}

export async function viewAllUsers(req, res, next) {
  try {
    const users = await UserService.fetchAllusers();
    res.status(200).json({ message: "List of users: ", users });
  } catch (error) {
    console.log(error);
    next(error);
  }
}
