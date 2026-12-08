import { JwtPayload } from "jsonwebtoken";
import config from "../../config";
import { pool } from "../../db";
import { jwtHelpers } from "../../utils/jwtHelpers";
import { passwordHelpers } from "../../utils/passwordHelpers";
import { IUser } from "./auth.interface";

const register = async (payload: IUser) => {
  const { name, email, password, role } = payload;
  const hashedPassword = await passwordHelpers.hashPassword(password);
  const result = await pool.query(
    `
        INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, COALESCE($4, 'member'))  RETURNING id, name, email, role
        `,
    [name, email, hashedPassword, role],
  );

  return result.rows[0];
};

const login = async (email: string, password: string) => {
  const isUserExist = await pool.query<IUser>(
    `
        SELECT * FROM users WHERE email=$1
        `,
    [email],
  );

  const user = isUserExist.rows[0];

  if (!user || !passwordHelpers.compareHash(password, user.password)) {
    const error = Object.assign(new Error("Invalid Email or Password"), {
      statusCode: 401,
    });
    throw error;
  }

  const token = jwtHelpers.generateToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  const refreshToken = jwtHelpers.generateRefreshToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  const { password: _, ...safeUser } = user;
  return { user: safeUser, token, refreshToken };
};

const generateAccessToken = async (token: string) => {
  if (!token) {
    throw new Error("Unauthorized Access, while generating token");
  }
  const decode = jwtHelpers.verifyRefreshToken(token) as JwtPayload;

  const user = await pool.query(
    `
            SELECT * FROM users WHERE email=$1
        `,
    [decode.email],
  );

  if (user.rowCount === 0) {
    throw new Error("User not found !!");
  }

  const accessToken = jwtHelpers.generateToken({
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role,
  });

  return {accessToken};
};

export const authService = {
  register,
  login,
  generateAccessToken,
};
