import { Model, DataTypes } from "@sequelize/core";
import { sequelize } from "../config/db.config";
import { Orders } from "./order.models";

export class User extends Model {
  declare id: number;
  declare name: string;
  declare email: string;
}

User.init(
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
      validate: {
        isEmail: true,
      },
    },
  },
  {
    sequelize,
    tableName: "users",
    timestamps: false,
  },
);

User.hasMany(Orders, {
  foreignKey: "user_id",
  as: "orders",
});

Orders.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
});
