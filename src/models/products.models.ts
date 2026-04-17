import { Model, DataTypes } from "@sequelize/core";
import { sequelize } from "../config/db.config";

export class Products extends Model {
  declare id: number;
  declare name: string;
  declare category_id: number;
}

Products.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    category: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "products",
    timestamps: false,
  },
);
