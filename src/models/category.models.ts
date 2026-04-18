import { Model, DataTypes } from "@sequelize/core";
import { sequelize } from "../config/db.config";

export class Category extends Model {
  declare id: number;
  declare category_name: string;
}

Category.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    category_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "categories",
    timestamps: false,
  },
);
