import rateLimit from "express-rate-limit";

export const globalRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: "Terlalu banyak request dari IP ini, coba lagi nanti."
  },
  standardHeaders: true,
  legacyHeaders: false
});