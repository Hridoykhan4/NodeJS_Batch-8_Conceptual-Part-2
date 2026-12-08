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
    const { user, token } = await authService.login(email, password);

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


export const authController = {register, login}