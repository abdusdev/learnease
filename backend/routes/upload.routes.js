import { Router } from "express";
import * as controller from "../controllers/upload.controller.js";
import { uploadFile } from "../middleware/upload.js";
import { requireFields, requireFile } from "../middleware/validate.js";

const router = Router();
router.post("/upload", uploadFile, requireFields(["userId"], "userId missing"), requireFile, controller.add);
router.get("/user/:userId", controller.getByUser);
router.delete("/delete/:id", controller.remove);

export default router;
