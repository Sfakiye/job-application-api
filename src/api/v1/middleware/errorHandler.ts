import { Request, Response, NextFunction } from "express";
import { ApiError } from "../models/responseModel";

/**
 * Sends a 404 response for any route that does not exist.
 *
 * @param _req - The incoming request.
 * @param res - The response object.
 */
export const notFoundHandler = (_req: Request, res: Response): void => {
    res.status(404).json({ success: false, message: "Route not found" });
};

/**
 * Converts thrown errors into JSON responses with the right status code.
 *
 * @param err - The error that was thrown.
 * @param _req - The incoming request.
 * @param res - The response object.
 * @param _next - The next middleware function.
 */
export const errorHandler = (
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction,
): void => {
    if (err instanceof ApiError) {
        res.status(err.statusCode).json({ success: false, message: err.message });
        return;
    }

        const { statusCode, code } = err as { statusCode?: unknown; code?: unknown };
    if (typeof statusCode === "number") {
        res.status(statusCode).json({ success: false, message: err.message, code });
        return;
    }

    if ((err as { type?: string }).type === "entity.parse.failed") {
        res.status(400).json({ success: false, message: "Invalid JSON in request body" });
        return;
    }

    console.error(err);
    res.status(500).json({ success: false, message: "Internal server error" });
};