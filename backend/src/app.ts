import express, { Response } from "express";
import cors from "cors";
import routes from "./routes/v1";
import { generalLimiter, errorConverter, errorHandler } from "./middleware";
import { ApiError } from "./utils";

const app = express();

// Global middlewares for the CORS handling and JSON parsing
app.use(cors());
app.use(express.json());

//  health
app.get("/health", (_, res: Response) => {
    res.json({ status: "healthy" });
});

// API v1 routes with rate limiting middleware to avoid abuse
app.use("/api/v1", generalLimiter, routes);

// 404 error handler
app.use((_req, _res, next) => next(new ApiError(404, "Not Found")));

// Error handling middleware to convert errors to API errors and handle them
app.use(errorConverter);
app.use(errorHandler);

export default app;
