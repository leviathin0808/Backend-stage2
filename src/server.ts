import express from "express";
import cors from "cors";
import path from "path";
import router from "./routes";
import { corsOptions } from "./config/cors";
import { globalRateLimiter } from "./middlewares/rate-limit.middleware";
import { errorMiddleware } from "./middlewares/error.middleware";
import { ensureUploadDir } from "./utils/ensure-upload-dir";

const app = express();
const PORT = 3000;

ensureUploadDir();

app.use(express.json());
app.use(cors(corsOptions));
app.use(globalRateLimiter);

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use(router);
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});