import { Router } from "express";
import * as controller from "../controllers/course.controller.js";

const router = Router();
router.post('/', controller.create);
router.get("/", controller.getAll);
router.get("/:id", controller.getById);

export default router;
