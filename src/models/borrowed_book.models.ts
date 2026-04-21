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
    indexes: [
      {
        unique: true,
        fields: ["user_id", "book_id"],
        name: "idx_unique_user_book",
      },
    ],
  },
);
