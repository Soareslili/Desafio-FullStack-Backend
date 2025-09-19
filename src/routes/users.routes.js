import { Router } from "express";
import { createUser, listUsers, setRole } from "../controllers/userController.js";
import { authRequired } from "../middlewares/auth.js";
import { requireRole } from "../middlewares/roles.js";

const router = Router();

router.post("/", authRequired, requireRole("admin"), createUser);
router.get("/", authRequired, requireRole("admin"), listUsers);
router.patch("/:id/role", authRequired, requireRole("admin"), setRole);

export default router;
