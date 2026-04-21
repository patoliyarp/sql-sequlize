import { User } from "./users.models";
import { Account } from "./account.models";
import { Orders } from "./order.models";
import { OrderItem } from "./orderItem.models";
import { Products } from "./products.models";
import { Category } from "./category.models";
import { Book } from "./books.models";
import { BorrowedBook } from "./borrowed_book.models";
import { Post } from "./post.models";
import { Like } from "./likes.models";

// Define associations
//Library Management — User <-> Book (Many-to-Many)

User.hasMany(BorrowedBook, {
  foreignKey: "user_id",
  as: "borrowedRecords",
});

BorrowedBook.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
});

Book.hasMany(BorrowedBook, {
  foreignKey: "book_id",
  as: "borrowedRecords",
});
BorrowedBook.belongsTo(Book, {
  foreignKey: "book_id",
  as: "book",
});

// E-Commerce — User -> Orders -> OrderItems -> Products

Orders.hasMany(OrderItem, {
  foreignKey: "order_id",
  as: "items",
});

OrderItem.belongsTo(Orders, {
  foreignKey: "order_id",
  as: "orders",
});

OrderItem.belongsTo(Products, {
  foreignKey: "product_id",
});
Products.hasMany(OrderItem, {
  foreignKey: "product_id",
});

User.hasMany(Orders, {
  foreignKey: "user_id",
  as: "orders",
});

Orders.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
});

//Banking — User -> Accounts

User.hasMany(Account, {
  foreignKey: "user_id",
  as: "account",
});
Account.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
});

//social media — User -> Post, User -> Like, Post -> Like

//user has many posts
User.hasMany(Post, {
  foreignKey: "user_id",
  as: "posts",
});

Post.belongsTo(User, {
  foreignKey: "user_id",
  as: "author",
});

//post has many likes
Post.hasMany(Like, {
  foreignKey: "post_id",
  as: "likes",
});

Like.belongsTo(Post, {
  foreignKey: "post_id",
  as: "post",
});

Like.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
});
