import { Router } from "express";
import * as controller from "../controllers/userRecommendation.controller.js";
import { requireFields } from "../middleware/validate.js";

const router = Router();
router.get("/getAll", controller.getAll);
router.post("/add", requireFields(["subject", "comment", "userId"], "All fields required"), controller.add);
router.delete("/delete/:id/:userId", controller.remove);

export default router;
