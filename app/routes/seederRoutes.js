import { Router } from "express";
import seederController from "../controllers/seederController.js";

const router = Router();

router.post("/", seederController.seed);
router.get("/", seederController.seed); // Allow GET request for simple testing in browser

export default router;
