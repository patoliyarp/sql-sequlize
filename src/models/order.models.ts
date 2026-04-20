import { Model, DataTypes, or } from "@sequelize/core";
import { sequelize } from "../config/db.config";
import { User } from "./users.models";
import { OrderItem } from "./orderItem.models";
import { Products } from "./products.models";

export class Orders extends Model {
  declare id: number;
  declare user_id: number;
  declare totalAmount: number;
}

Orders.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: User, key: "id" },
    },
    totalAmount: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "orders",
    timestamps: true,
  },
);

Orders.hasMany(OrderItem, {
  foreignKey: "order_id",
  as: "items",
});

OrderItem.belongsTo(Orders, {
  foreignKey: "order_id",
  as: "orders",
});

OrderItem.belongsTo(Products, { foreignKey: "product_id" });
Products.hasMany(OrderItem, { foreignKey: "product_id" });
