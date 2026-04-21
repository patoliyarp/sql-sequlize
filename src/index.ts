import { configDotenv } from "dotenv";
configDotenv();
import { app } from "./app";
import { connectDB, sequelize } from "./config/db.config";

import "./models/association";

connectDB()
  .then(async () => {
    // Sync models with the database
    await sequelize.sync({ alter: true });

    app.listen(process.env.PORT || 8000, () => {
      console.log("sever listen of:3000");
    });
  })
  .catch((err) => {
    console.error("DB connection failed:", err);
    process.exit(1);
  });
