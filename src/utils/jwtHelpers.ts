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

const verifyRefreshToken = (token: string) => {
    return jwt.verify(token, config.REFRESH_SECRET)
}

const generateRefreshToken = (payload: JwtPayload) => {
    return jwt.sign(payload, config.REFRESH_SECRET, {
        expiresIn: "20d"
    })
}

export const jwtHelpers = {
  generateToken,
  verifyToken,
  generateRefreshToken,
  verifyRefreshToken
};
