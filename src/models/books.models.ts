import { Model, DataTypes } from "@sequelize/core";
import { sequelize } from "../config/db.config";

export class Book extends Model {
  declare id: number;
  declare title: string;
  declare author: string;
  declare category: string;
}

Book.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    author: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "books",
    timestamps: false,
  }
);