import { NextFunction, Request, Response } from "express";
import { Book } from "../models/books.models";
import { ApiError } from "../utils/ApiError";

export const addBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { title, author, category } = req.body;

    if (!title || !author || !category) {
      return next(new ApiError("Title, author and category are required", 400));
    }

    const book = await Book.create({ title, author, category });
    if (!book) {
      return next(new ApiError("Failed to create book", 500));
    }

    res
      .status(201)
      .json({ success: true, message: "Book added successfully", data: book });
  } catch (error) {
    next(error);
  }
};

export const getAllBooks = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const books = await Book.findAll();
    //validate books
    if (!books || books.length == 0) {
      return next(new ApiError("Failed to retrieve books", 500));
    }
    res.status(200).json({ success: true, data: books });
  } catch (error) {
    next(error);
  }
};

export const getBookById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    //validate id
    if (!id) {
      return next(new ApiError("Book ID is required", 400));
    }
    const book = await Book.findByPk(id);
    if (book) {
      res.status(200).json({ success: true, data: book });
    } else {
      next(new ApiError("Book not found", 404));
    }
  } catch (error) {
    next(error);
  }
};

export const updateBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const { title, author, category } = req.body;
    if (!id) {
      return next(new ApiError("Book ID is required", 400));
    }
    if (!title || !author || !category) {
      return next(new ApiError("Title, author and category are required", 400));
    }

    const book = await Book.findByPk(id);
    if (book) {
      book.title = title || book.title;
      book.author = author || book.author;
      book.category = category || book.category;
      await book.save();
      res.status(200).json({ success: true, data: book });
    } else {
      next(new ApiError("Book not found", 404));
    }
  } catch (error) {
    next(new ApiError("Failed to update book", 500));
  }
};

export const deleteBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const book = await Book.findByPk(id);
    if (book) {
      await book.destroy();
      res
        .status(200)
        .json({ success: true, message: "Book deleted successfully" });
    } else {
      next(new ApiError("Book not found", 404));
    }
  } catch (error) {
    next(new ApiError("Failed to delete book", 500));
  }
};
