import { NextFunction, Request, RequestHandler, Response } from "express";
import { jwtHelpers } from "../utils/jwtHelpers";
import { JwtPayload } from "jsonwebtoken";
const verifyToken: RequestHandler = async (req, res, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    throw new Error("Access Denied, Token not found");
  }
  try {
    const decoded = jwtHelpers.verifyToken(authHeader);
    req.user = decoded as JwtPayload;
    next();
  } catch (err) {
    next(new Error("Invalid or Expired token"));
  }
};

const authorizedRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      const error = new Error("Forbidden: You don't have access!") as Error & {
        statusCode: number;
      };
      error.statusCode = 403;
      throw error;
    }
    next();
  };
};

export const authMiddleware = { verifyToken, authorizedRoles };
