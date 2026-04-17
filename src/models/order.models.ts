import { Model, DataTypes, or } from "@sequelize/core";
import { sequelize } from "../config/db.config";
import { User } from "./users.models";
import { OrderItem } from "./orderItem.models";
import { Products } from "./products.models";

export class Order extends Model {
  declare id: number;
  declare userId: number;
  declare totalAmount: number;
}

Order.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    userId: {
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
    tableName: "order",
    timestamps: true,
  },
);

Order.hasMany(OrderItem, {
  foreignKey: "orderId",
  as: "items",
});

OrderItem.belongsTo(Order, {
  foreignKey: "orderId",
  as: "order",
});

OrderItem.belongsTo(Products, { foreignKey: "productId" });
Products.hasMany(OrderItem, { foreignKey: "productId" });
