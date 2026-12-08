import { RequestHandler } from "express";
import sendResponse from "../../utils/sendResponse";
import { authService } from "./auth.service";

const register: RequestHandler = async (req, res, next) => {
  try {
    const result = await authService.register(req.body);
    sendResponse(res, {
      message: "User Registered Successfully",
      statusCode: 200,
      success: true,
      data: result,
    });
  } catch (err: unknown) {
    next(err);
  }
};

const login: RequestHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, token, refreshToken } = await authService.login(
      email,
      password,
    );

    res.cookie("refreshToken", refreshToken, {
      secure: false,
      httpOnly: true,
      sameSite: "lax",
    });

    sendResponse(res, {
      message: "User logged in Successfully",
      statusCode: 201,
      success: true,
      data: { user, token },
    });
  } catch (err) {
    next(err);
  }
};

const generateToken: RequestHandler = async (req, res) => {
  try {
    const result = await authService.generateAccessToken(
      req.cookies.refreshToken,
    );

    sendResponse(res, {
      success: true,
      message: "Access Token Generated Successfully",
      statusCode: 200,
      data: result,
    });
  } catch (err: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: err.message,
      error: err,
    });
  }
};

export const authController = { register, login, generateToken };
