import { NextFunction, Request, RequestHandler } from "express";
import { jwtHelpers } from "../utils/jwtHelpers";
import { JwtPayload } from "jsonwebtoken";
const verifyToken: RequestHandler = async(req, res, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if(!authHeader) {
    throw new Error("Access Denied, Token not found")
  }
  try{
    const decoded = await jwtHelpers.verifyToken(authHeader);
    console.log(decoded);
    req.user = decoded as JwtPayload
    next()
}
catch{
    throw new Error('Invalid or Expired token')
}
};


const authorizedRoles = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        
    }
 }

 export const authMiddleware = {verifyToken, authorizedRoles}