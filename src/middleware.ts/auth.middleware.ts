import { Request, Response, NextFunction } from "express";
import { verifyToken, extractTokenFromHeader } from "../utils/jwt";
import { JWTPayload } from "../types";

// Extend Express Request untuk menambah user property
declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload;
    }
  }
}

// [C1] - Middleware Authentication JWT
export function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    const token = extractTokenFromHeader(req.headers.authorization);

    if (!token) {
      res.status(401).json({
        success: false,
        message: "Token tidak ditemukan. Silakan login terlebih dahulu.",
      });
      return;
    }

    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Token tidak valid atau sudah kadaluarsa.",
    });
  }
}

// [D1] - Middleware Authorization dengan role-based access
export function authorize(...roles: ("admin" | "user")[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Unauthorized. Silakan login.",
      });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: `Forbidden. Hanya ${roles.join(", ")} yang dapat mengakses endpoint ini.`,
      });
      return;
    }

    next();
  };
}

// Contoh penggunaan:
// router.get("/admin/dashboard", authenticate, authorize("admin"), handler)
// router.get("/profile", authenticate, authorize("admin", "user"), handler)