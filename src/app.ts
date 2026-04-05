import express, { Application, Request, Response } from "express";
import authRoutes from "./routes/auth.routes";

const app: Application = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", authRoutes);

// Health check
app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Day 5 - Authentication, Authorization & Security API",
    version: "1.0.0",
    endpoints: {
      "POST /api/register": "Daftarkan user baru (dengan validasi input)",
      "POST /api/login": "Login user (JWT token)",
      "GET /api/profile": "Lihat profil (butuh token)",
      "GET /api/admin/users": "Semua user (admin only)",
    },
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ success: false, message: "Endpoint tidak ditemukan" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
  console.log(`📋 Endpoint tersedia:`);
  console.log(`   POST   /api/register`);
  console.log(`   POST   /api/login`);
  console.log(`   GET    /api/profile   (🔒 auth)`);
  console.log(`   GET    /api/admin/users (🔒 admin only)`);
});

export default app;