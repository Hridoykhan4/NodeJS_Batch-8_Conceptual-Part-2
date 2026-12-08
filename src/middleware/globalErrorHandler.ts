import { NextFunction, Request, Response } from "express";
import sendResponse from "../utils/sendResponse";

const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
    console.log(err.stack);
    sendResponse(res, {message: err?.message || "Internal Server Error", statusCode:500, success: false})
};

export default globalErrorHandler