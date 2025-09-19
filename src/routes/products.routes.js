import { Router } from "express";
import {
  createProduct, listProducts, getProduct, updateProduct, deleteProduct, listProductsAPI
} from "../controllers/productController.js";
import { authRequired } from "../middlewares/auth.js";
import { requireRole } from "../middlewares/roles.js";

const router = Router();


router.get("/", authRequired, listProducts);
router.get("/:id", authRequired, getProduct);
router.post("/", authRequired, requireRole("analista", "supervisor"), createProduct);
router.put("/:id", authRequired, requireRole("supervisor"), updateProduct);
router.delete("/:id", authRequired, requireRole("supervisor"), deleteProduct);


router.get("/public/api", (_req, res) => res.status(404).json({ message: "Use /api/produtos/" })); 
export const apiRouter = Router();
apiRouter.get("/", authRequired, listProductsAPI); 

export default router;
