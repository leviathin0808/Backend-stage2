import { CorsOptions } from "cors";

const allowedOrigins: string[] = [
  "http://localhost:5173",
  "http://127.0.0.1:5500"
];

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin) {
      return callback(null, true);
    }

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Origin tidak diizinkan oleh CORS"));
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
};