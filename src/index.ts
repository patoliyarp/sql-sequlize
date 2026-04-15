import { configDotenv } from "dotenv";
configDotenv();
import { app } from "./app";
import { connectDB } from "./config/db.config";

connectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log("sever listen of:3000");
    });
  })
  .catch((err) => {
    console.error("DB connection failed:", err);
    process.exit(1);
  });
