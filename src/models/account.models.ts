import { Model, DataTypes } from "@sequelize/core";
import { sequelize } from "../config/db.config";
import { User } from "./users.models";

export class Account extends Model {
  declare id: number;
  declare user_id: number;
  declare balance: number;
}

Account.init(
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: User, key: "id" },
      index: true,
    },
    balance: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "account",
    timestamps: true,
    indexes: [
      {
        name: "idx_account_user_id",
        fields: ["user_id"],
      },
    ],
  },
);

User.hasMany(Account, {
  foreignKey: "user_id",
  as: "account",
});
Account.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
});
