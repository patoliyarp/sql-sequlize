import { Model, DataTypes } from "@sequelize/core";
import { sequelize } from "../config/db.config";
import { Category } from "./category.models";

export class Products extends Model {
  declare id: number;
  declare name: string;
  declare category_id: number;
  declare price: number;
  declare stock: number;
}

Products.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    product_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: Category, key: "id" },
    },
  },
  {
    sequelize,
    tableName: "products",
    timestamps: false,
  },
);
