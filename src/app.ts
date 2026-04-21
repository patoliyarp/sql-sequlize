import express from "express";
import cookieParser from "cookie-parser";
import { errorMiddleware } from "./middleware/error.middleware";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

import indexRoutes from "./routes/index.route";

app.use("/api/v1", indexRoutes);

app.use(errorMiddleware);

export { app };
