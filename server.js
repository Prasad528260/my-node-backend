import express from "express";
import cors from "cors";
import "./src/database/index.js";
import cookieParser from "cookie-parser";
import userRoutes from "./src/routes/userRoutes.js";
import { corsUrl, environment, port } from "./config.js";
import todoRoutes from "./src/routes/todoRoutes.js";
import logger from "./src/core/Logger.js";
import { errorType } from "./src/core/ApiError.js";
import { ApiError } from "./src/core/ApiError.js";
import { InternalServerError } from "./src/core/CustomError.js";
import { connectRedis } from "./src/cache/index.js";
import swaggerRouter from "./src/swagger.js"; 

const PORT = port ?? 8080;

export const app = express();

app.use(cors({ origin: corsUrl, optionsSuccessStatus: 200 }));

app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users", userRoutes);
app.use("/api/todo", todoRoutes);
app.use("/api-docs", swaggerRouter);

app.use((error, req, res, next) => {
  if (error instanceof ApiError) {
    ApiError.handle(error, res);
    if (error.errorType === errorType.INTERNAL_SERVER_ERROR) {
      logger.error(
        `500 - ${error.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`
      );
    } else {
      logger.error(
        `500 - ${error.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`
      );
    }
    logger.error(error.stack);
    if (environment === "development") {
      return res.status(500).json({
        message: error.message,
        stack: error.stack,
      });
    }
  }
  ApiError.handle(new InternalServerError(), res);
});

app.listen(PORT, async () => {
  try {
    await connectRedis();
    console.log('Connected to Redis');
  } catch (error) {
    console.warn('Warning: Could not connect to Redis. Running without Redis cache.');
    console.warn('To enable Redis, please make sure Redis server is running.');
  }
  console.log(`Server is running on port ${PORT}`);
});

  