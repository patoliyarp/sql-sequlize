//create user controller and also write update user and delete user and add route for it
import { Request, Response, NextFunction } from "express";
import { User } from "../models/users.models";
import { ApiError } from "../utils/ApiError";
import { Op } from "@sequelize/core";

async function signup(req: Request, res: Response, next: NextFunction) {
  try {
    const { username, email, password } = req.body;

    //Check if field is not empty
    if ([username, email, password].some((val) => !val?.toString().trim())) {
      return next(new ApiError("All fields are required", 400));
    }

    //Handle existing user

    const existingUser = await User.findOne({
      where: {
        [Op.or]: [{ name: username }, { email: email }],
      },
    });
    if (existingUser) {
      return next(new ApiError("user already exists", 409));
    }

    //Create new user
    const newUser = await User.create({
      name: username,
      email,
      password,
    });

    if (!newUser) {
      return next(new ApiError("Error while register user", 400));
    }

    const userObj = {
      username: newUser.name,
      email: newUser.email,
    };

    res.status(200).json({
      success: true,
      message: "User signup successfully please check your email to verify ",
      user: userObj,
    });
  } catch (error) {
    next(error);
  }
}

async function signin(req: Request, res: Response, next: NextFunction) {
  try {
    const { UsernameOrEmail, password } = req.body;

    //Check if field is not empty
    if (!UsernameOrEmail || !password) {
      return next(new ApiError("please give  proper values", 400));
    }

    //Handle existing user

    const existingUser = await User.findOne({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: UsernameOrEmail } },
          { email: { [Op.iLike]: UsernameOrEmail } },
        ],
      },
    });
    if (!existingUser) {
      return next(new ApiError("User does not exist please signup first", 400));
    }

    //Compare password using bcrypt
    const passwordCompare = await existingUser.comparePassword(password);

    if (!passwordCompare) {
      return next(new ApiError("Password is not correct", 400));
    }

    //Generate accessToken
    const accessToken = existingUser.generateRefreshToken();

    const CookeAge = 7 * 24 * 60 * 60 * 1000;

    //Send cookies to user browser
    res
      .status(200)
      .cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: CookeAge,
      })
      .json({
        success: true,
        message: "User login successfully",
      });
  } catch (error) {
    next(error);
  }
}

export const getAllUsers = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const users = await User.findAll();
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    if (!id) {
      return next(new ApiError("User ID is required", 400));
    }
    const user = await User.findByPk(id);
    if (user) {
      res.status(200).json({ success: true, data: user });
    } else {
      return next(new ApiError("User not found", 404));
    }
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const { name, email, password } = req.body;
    if (!id) {
      return next(new ApiError("User ID is required", 400));
    }

    const user = await User.findByPk(id);
    if (user) {
      user.name = name || user.name;
      user.email = email || user.email;
      user.password = password || user.password;
      await user.save();
      res.status(200).json({ success: true, data: user });
    } else {
      return next(new ApiError("User not found", 404));
    }
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    if (!id) {
      return next(new ApiError("User ID is required", 400));
    }
    const user = await User.findByPk(id);
    if (user) {
      await user.destroy();
      res
        .status(200)
        .json({ success: true, message: "User deleted successfully" });
    } else {
      return next(new ApiError("User not found", 404));
    }
  } catch (error) {
    next(error);
  }
};

export { signup, signin };
