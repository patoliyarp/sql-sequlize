import { Sequelize } from "@sequelize/core";
import { PostgresDialect } from "@sequelize/postgres";
import { ApiError } from "../utils/ApiError";

export const sequelize = new Sequelize({
  dialect: PostgresDialect,
  database: "students",
  user: "postgres",
  password: "password",
  host: "localhost",
  port: 5432,
  ssl: false,
  clientMinMessages: "notice",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("DB Connected");
  } catch (error) {
    console.error("Connection error:", error);
    throw new ApiError(`${error}`, 500);
  }
}
export { connectDB };
