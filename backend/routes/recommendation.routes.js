import { Router } from "express";
import * as controller from "../controllers/recommendation.controller.js";

const router = Router();
router.get("/getData", controller.getAll);

export default router;
