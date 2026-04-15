import { DataTypes, Model } from "@sequelize/core";
import { sequelize } from "../config/db.config";

export class Course extends Model {
  declare id: number;
  declare name: string;
}

Course.init(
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
  },
  {
    sequelize,
    tableName: "courses",
    timestamps: false,
  },
);
