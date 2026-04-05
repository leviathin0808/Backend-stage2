import { NextFunction, Request, Response } from "express";
import multer from "multer";
import { ApiResponse } from "../types/api-response.type";

export const errorMiddleware = (
  err: Error,
  _req: Request,
  res: Response<ApiResponse>,
  next: NextFunction
): Response | void => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "Ukuran file terlalu besar. Maksimal 2MB."
      });
    }

    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  if (err) {
    return res.status(400).json({
      success: false,
      message: err.message || "Terjadi kesalahan."
    });
  }

  next();
};