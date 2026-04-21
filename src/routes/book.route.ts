//create routinng for book
import { Router } from "express";
import {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} from "../controller/book.controller";

const router = Router({ mergeParams: true });

router.post("/books", addBook);
router.get("/books", getAllBooks);
router.get("/books/:id", getBookById);
router.put("/books/:id", updateBook);
router.delete("/books/:id", deleteBook);

import {
  borrowBook,
  getBorrowedBooksByUser,
  getUsersWithMoreThanTwoBorrowedBooks,
} from "../controller/borrowBook.controller";

router.post("/borrow", borrowBook);
router.get("/borrow/user/:userId", getBorrowedBooksByUser);
router.get("/borrow/users/more-than-two", getUsersWithMoreThanTwoBorrowedBooks);
export default router;
