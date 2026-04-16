//create user controller and also write update user and delete user and add route for it
import { Request, Response, NextFunction } from "express";
import { User } from "../models/users.models";
import { ApiError } from "../utils/ApiError";

export const addUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return next(new ApiError("Name and email are required", 400));
    }
    const user = await User.create({ name, email });
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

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
    const { name, email } = req.body;
    if (!id) {
      return next(new ApiError("User ID is required", 400));
    }
    if (!name || !email) {
      return next(new ApiError("Name and email are required", 400));
    }
    const user = await User.findByPk(id);
    if (user) {
      user.name = name || user.name;
      user.email = email || user.email;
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
