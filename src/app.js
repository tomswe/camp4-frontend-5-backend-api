import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import logger from "./middleware/logger.js";
import dotenv from "dotenv";
import todoRoutes from "./modules/todo/todoRoute.js";

dotenv.config();
const app = express();
const isTest = process.env.NODE_ENV === "development";

app.use(
  cors({
    origin: "*", // Atur sesuai kebutuhan, bisa juga menggunakan array untuk beberapa domain
  }),
);
app.use(helmet());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: isTest ? 10000 : 100,
  }),
);
app.use(express.json());
app.use(logger);
app.use("/api/todos", todoRoutes);

export default app;
