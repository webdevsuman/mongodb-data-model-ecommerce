import { Router } from "express";
import lookupRoutes from "./lookupRoutes.js";
import groupRoutes from "./groupRoutes.js";
import combinedRoutes from "./combinedRoutes.js";
import seederRoutes from "./seederRoutes.js";

const router = Router();

router.use("/queries/lookup", lookupRoutes);
router.use("/queries/group", groupRoutes);
router.use("/queries/combined", combinedRoutes);
router.use("/seed", seederRoutes);

export default router;
