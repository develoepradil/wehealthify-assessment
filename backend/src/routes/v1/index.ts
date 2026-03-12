import { Router } from "express";
import authRoutes from "../../modules/auth/auth.routes";
import outcomeRoutes from "../../modules/outcomes/outcome.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/outcomes", outcomeRoutes);

export default router;
