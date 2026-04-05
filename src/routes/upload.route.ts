import { Router } from "express";
import { uploadProfilePictureController } from "../controllers/upload.controller";
import { uploadProfilePicture } from "../middlewares/upload.middleware";

const uploadRouter = Router();

uploadRouter.post("/upload-profile-picture", uploadProfilePicture, uploadProfilePictureController);

export default uploadRouter;