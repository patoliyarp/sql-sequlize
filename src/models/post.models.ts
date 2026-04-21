import { Model, DataTypes } from "@sequelize/core";
import { sequelize } from "../config/db.config";
import { User } from "./users.models";

export class Post extends Model {
  declare id: number;
  declare user_id: number;
  declare content: string;
  declare tags: string[];
  declare metadata: object;
}

Post.init(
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
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
      allowNull: false,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "posts",
    timestamps: true,
    createdAt: "create_at",
    updatedAt: "updated_at",
    indexes: [
      {
        fields: ["user_id"],
        name: "idx_posts_user_is",
      },
      {
        fields: ["tags"],
        using: "GIN",
        name: "idx_posts_tags_gin",
      },
      {
        fields: ["metadata"],
        using: "GIN",
        name: "idx_posts_metadata_gin",
      },
    ],
  },
);
