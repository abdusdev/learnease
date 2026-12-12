import { Router } from "express";
import * as controller from "../controllers/attendance.controller.js";

const router = Router();
router.get("/today/:userId", controller.getToday);
router.get("/summary/:userId", controller.getSummary);
router.post("/mark", controller.mark);

export default router;
