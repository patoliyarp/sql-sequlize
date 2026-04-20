import { Model, DataTypes } from "@sequelize/core";
import { sequelize } from "../config/db.config";
import { User } from "./users.models";
import { Book } from "./books.models";
export class BorrowedBook extends Model {
  declare user_id: number;
  declare book_id: number;
}

BorrowedBook.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: { model: User, key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    book_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: { model: Book, key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    sequelize,
    tableName: "borrowed_book",
    timestamps: false,
  },
);

// Define associations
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
