import { Router } from "express";
import combinedController from "../controllers/combinedController.js";

const router = Router();

router.get("/q21", combinedController.getTotalSpendingPerUser);
router.get("/q22", combinedController.getHighSpenders);
router.get("/q23", combinedController.getTopSellingProducts);
router.get("/q24", combinedController.getAverageOrderValuePerCategory);
router.get("/q25", combinedController.getTotalRevenuePerUser);
router.get("/q26", combinedController.getUsersWithMoreThanThreeOrders);
router.get("/q27", combinedController.getDailyRevenueReport);
router.get("/q28", combinedController.getTotalPaidAmount);
router.get("/q29", combinedController.getUnorderedProducts);
router.get("/q30", combinedController.getDashboard);

export default router;
