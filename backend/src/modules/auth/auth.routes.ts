import { Router } from "express";
import { authLimiter, validate } from "../../middleware";
import { loginController } from "./auth.controller";
import { loginValidators } from "./auth.validators";

const router = Router();

router.post("/login", authLimiter, validate(loginValidators), loginController);

export default router;
