import { NextFunction, Request, Response } from "express";

export function notFound(_request: Request, response: Response) {
  response.status(404).json({ message: "Resource not found" });
}

export function errorHandler(
  error: Error,
  _request: Request,
  response: Response,
  _next: NextFunction
) {
  response.status(500).json({
    message: error.message || "Something went wrong"
  });
}
