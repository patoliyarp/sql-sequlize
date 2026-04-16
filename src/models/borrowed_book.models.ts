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
User.belongsToMany(Book, {
  through: BorrowedBook,
  foreignKey: "userId",
  otherKey: "bookId",
  as: "books",
});
Book.belongsToMany(User, {
  through: BorrowedBook,
  foreignKey: "bookId",
  otherKey: "userId",
  as: "users",
});
