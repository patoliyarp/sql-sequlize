import { DataTypes, Model } from "@sequelize/core";
import { sequelize } from "../config/db.config";
import { Course } from "./course.models";

export class Student extends Model {
  declare id: number;
  declare name: string;
  declare email: string;
  declare age: number;
  declare courseId: number;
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
    courseId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "students",
  },
);

/* Associations */
Course.hasMany(Student, { foreignKey: "courseId" });
Student.belongsTo(Course, { foreignKey: "courseId" });
