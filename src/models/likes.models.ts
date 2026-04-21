import { Model, DataTypes } from "@sequelize/core";
import { User } from "./users.models";
import { sequelize } from "../config/db.config";
import { Post } from "./post.models";

export class Like extends Model {
  declare id: number;
  declare user_id: number;
  declare post_id: number;
}

Like.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: User, key: "id" },
    },
    post_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: Post, key: "id" },
    },
  },
  {
    sequelize,
    tableName: "likes",
    timestamps: false,
    indexes: [
      {
        fields: ["post_id", "user_id"],
        name: "idx_likes_user_id",
      },
      {
        fields: ["post_id"],
        name: "idx_likes_post_id",
      },
    ],
  },
);
