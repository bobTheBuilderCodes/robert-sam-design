import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    email: string;
  };
}

export function requireAuth(
  request: AuthenticatedRequest,
  response: Response,
  next: NextFunction
) {
  const token = request.headers.authorization?.replace("Bearer ", "");

  if (!token) {
    return response.status(401).json({ message: "Unauthorized" });
  }

  try {
    request.user = jwt.verify(token, env.JWT_SECRET) as {
      userId: string;
      email: string;
    };
    return next();
  } catch (error) {
    return response.status(401).json({ message: "Invalid token" });
  }
}
