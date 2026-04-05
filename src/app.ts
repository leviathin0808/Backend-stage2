import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import productRoutes from "./routes/product.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "API running..." });
});

app.use("/auth", authRoutes);
app.use("/supplier/products", productRoutes);

export default app;

