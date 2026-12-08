import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config";

const generateToken = (payload: JwtPayload) => {
  return jwt.sign(payload, config.JWT_SECRET, {
    expiresIn: "1d",
  });
};

const verifyToken = (token: string) => {
  return jwt.verify(token, config.JWT_SECRET);
};

export const jwtHelpers = {
  generateToken,
  verifyToken,  
};
