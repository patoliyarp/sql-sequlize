import { Model, DataTypes } from "@sequelize/core";
import { sequelize } from "../config/db.config";
import { User } from "./users.models";
import { Book } from "./books.models";
export class BorrowedBook extends Model {
  declare userId: number;
  declare bookId: number;
}

BorrowedBook.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: { model: User, key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    bookId: {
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
  foreignKey: "userId",
  as: "borrowedRecords",
});

BorrowedBook.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

Book.hasMany(BorrowedBook, {
  foreignKey: "bookId",
  as: "borrowedRecords",
});
BorrowedBook.belongsTo(Book, {
  foreignKey: "bookId",
  as: "book",
});
