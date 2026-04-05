import { Request, Response, NextFunction } from "express";
import { verifyToken, extractTokenFromHeader } from "../utils/jwt";
import { JWTPayload } from "../types";

declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload;
    }
  }
}

export function authenticate(req: Request, res: Response, next: NextFunction): void {
  try {
    const token = extractTokenFromHeader(req.headers.authorization);
    if (!token) {
      res.status(401).json({ success: false, message: "Token tidak ditemukan." });
      return;
    }
    req.user = verifyToken(token);
    next();
  } catch {
    res.status(401).json({ success: false, message: "Token tidak valid atau kadaluarsa." });
  }
}

export function authorize(...roles: ("admin" | "user")[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Unauthorized." });
      return;
    }
    if (!roles.includes(req.user.role)) {
      res.status(403).json({ success: false, message: `Forbidden. Hanya ${roles.join(", ")} yang bisa akses.` });
      return;
    }
    next();
  };
}