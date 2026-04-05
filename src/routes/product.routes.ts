import { Router } from "express";
import {
    createProduct,
    deleteProduct,
    getProducts,
    updateProduct
} from "../controllers/product.controller";
import authenticate from "../middlewares/auth.controller";
import authorizeRole from "../middlewares/role.controller";
import validate from "../middlewares/validate.middleware";
import { productSchema, updateProductSchema } from "../schemas/product.schema";

const router = Router();

router.get("/", authenticate, authorizeRole("supplier", "admin"), getProducts);

router.post(
    "/",
    authenticate,
    authorizeRole("supplier", "admin"),
    validate(productSchema),
    createProduct
);

router.put(
    "/:id",
    authenticate,
    authorizeRole("supplier", "admin"),
    validate(updateProductSchema),
    updateProduct
);

router.delete(
    "/:id",
    authenticate,
    authorizeRole("supplier", "admin"),
    deleteProduct
);

export default router;