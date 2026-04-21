import { Category } from "../models/category.models";
import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";

async function addCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const { name } = req.body;

    if (!name) {
      return next(new ApiError("Category name is required", 400));
    }

    const category = await Category.create({ name });

    // Return the created category
    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
}

async function getAllCategories(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const categories = await Category.findAll();
    res.status(200).json({
      success: true,
      message: "Categories retrieved successfully",
      data: categories,
    });
  } catch (error) {
    next(error);
  }
}

async function updateCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!name) {
      return next(new ApiError("Category name is required", 400));
    }

    const category = await Category.findByPk(id);
    if (!category) {
      return next(new ApiError("Category not found", 404));
    }

    category.category_name = name;
    await category.save();
    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    next(error);
  }
}

export { addCategory, getAllCategories, updateCategory };
