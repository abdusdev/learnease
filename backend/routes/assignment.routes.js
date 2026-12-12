import { Router } from "express";
import * as controller from "../controllers/assignment.controller.js";

const router = Router();
router.get("/getall/:userId", controller.getAll);
router.post("/addnew", controller.add);
router.put("/update/:id", controller.update);
router.delete("/delete/:id", controller.remove);

export default router;
