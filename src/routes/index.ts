import { Router } from "express";
import uploadRouter from "./upload.route";
import { healthCheckController } from "../controllers/upload.controller";

const router = Router();

router.get("/", healthCheckController);
router.use("/", uploadRouter);

export default router;