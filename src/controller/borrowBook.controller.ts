//create contrller for borrow book and also wriet revoke book and add route for it
import { Request, Response, NextFunction } from "express";
import { sequelize } from "../config/db.config";
import { BorrowedBook } from "../models/borrowed_book.models";
import { User } from "../models/users.models";
import { Book } from "../models/books.models";
import { ApiError } from "../utils/ApiError";

export const borrowBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { userId, bookId } = req.body;

    if (!userId || !bookId) {
      return next(new ApiError("userId and bookId are required", 400));
    }

    const user = await User.findByPk(userId);
    const book = await Book.findByPk(bookId);
    if (!user) {
      return next(new ApiError("User not found", 404));
    }
    if (!book) {
      return next(new ApiError("Book not found", 404));
    }
    const existing = await BorrowedBook.findOne({ where: { userId, bookId } });

    if (existing) {
      return next(
        new ApiError("This user has already borrowed this book", 409),
      );
    }
    const borrowedBook = await BorrowedBook.create({ userId, bookId });
    res.status(201).json({
      success: true,
      message: "Book borrowed successfully",
      data: borrowedBook,
    });
  } catch (error) {
    next(error);
  }
};

export const getBorrowedBooksByUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { userId } = req.params;

    const borrowedBooks = await BorrowedBook.findAll({
      where: { userId },
      include: [Book],
    });
    if (!borrowedBooks) {
      return next(new ApiError("Failed to retrieve borrowed books", 500));
    }
    res.status(200).json({ success: true, data: borrowedBooks });
  } catch (error) {
    next(error);
  }
};

export const getUsersWithMoreThanTwoBorrowedBooks = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const users = await User.findAll({
      include: [
        {
          model: BorrowedBook,
          attributes: [],
        },
      ],
      group: ["User.id"],
      having: sequelize.literal("COUNT(BorrowedBooks.bookId) > 2"),
    });
    if (!users) {
      return next(new ApiError("Failed to retrieve users", 500));
    }
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};
export const revokeBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { userId, bookId } = req.body;

    if (!userId || !bookId) {
      return next(new ApiError("userId and bookId are required", 400));
    }

    const borrowedBook = await BorrowedBook.findOne({
      where: { userId, bookId },
    });
    if (!borrowedBook) {
      return next(new ApiError("Borrowed book record not found", 404));
    }
    await borrowedBook.destroy();
    res.status(200).json({
      success: true,
      message: "Book revoked successfully",
    });
  } catch (error) {
    next(error);
  }
};
