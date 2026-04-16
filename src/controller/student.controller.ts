import { Student } from "../models/student.models";
import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";

export const createStudent = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const student = await Student.create(req.body);
    // perform a check to see if the student was created successfully dont use !stundent because it return empty arry if the student was not created use sequlize method to check if the student was created successfully

    if (!student) {
      return next(new ApiError("Failed to create student", 400));
    }
    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

export const getStudents = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const students = await Student.findAll();
    if (!students || students.length === 0) {
      return next(new ApiError("No students found", 404));
    }
    res.status(200).json({
      success: true,
      message: "Students retrieved successfully",
      data: students,
    });
  } catch (error) {
    next(error);
  }
};

export const getStudent = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const student = await Student.findByPk(req.params.id);

    if (!student) {
      return next(new ApiError("Student not found", 404));
    }
    res.status(200).json({
      success: true,
      message: "Student retrieved successfully",
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

export const updateStudent = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    await Student.update(req.body, {
      where: { id: req.params.id },
    });

    const updated = await Student.findByPk(req.params.id);
    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteStudent = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const deleted = await Student.destroy({
      where: { id: req.params.id },
    });
    if (!deleted) {
      return next(new ApiError("Student not found", 404));
    }
    res.status(200).json({ message: "Deleted successfully" });
  } catch (error) {
    next(error);
  }
};
