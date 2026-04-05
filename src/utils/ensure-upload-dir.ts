import fs from "fs";
import path from "path";

export const uploadDir = path.join(__dirname, "../../uploads");

export const ensureUploadDir = (): void => {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
};