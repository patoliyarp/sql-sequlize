import { DataTypes, Model } from "@sequelize/core";
import { sequelize } from "../config/db.config";

export class Student extends Model {
  declare id: number;
  declare name: string;
  declare email: string;
  declare age: number;
  declare course: string;
}

Student.init(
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
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    age: {
      type: DataTypes.INTEGER,
    },
    course: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "students",
    timestamps: false,
    // createdAt: false,
    // updatedAt: false,
  },
);
