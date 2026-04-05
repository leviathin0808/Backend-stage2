import { Request, Response } from "express";
import { ApiResponse } from "../types/api-response.type";

interface UploadFileResponse {
  originalName: string;
  filename: string;
  mimetype: string;
  size: number;
  url: string;
}

export const uploadProfilePictureController = (
  req: Request,
  res: Response<ApiResponse<UploadFileResponse>>
): Response => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "File gambar wajib diupload."
    });
  }

  return res.status(200).json({
    success: true,
    message: "Foto profile berhasil diupload.",
    data: {
      originalName: req.file.originalname,
      filename: req.file.filename,
      mimetype: req.file.mimetype,
      size: req.file.size,
      url: `http://localhost:3000/uploads/${req.file.filename}`
    }
  });
};

export const healthCheckController = (
  _req: Request,
  res: Response<ApiResponse>
): Response => {
  return res.status(200).json({
    success: true,
    message: "API berjalan dengan baik"
  });
};