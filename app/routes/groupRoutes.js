import { Router } from "express";
import groupController from "../controllers/groupController.js";

const router = Router();

router.get("/q11", groupController.getTotalRevenue);
router.get("/q12", groupController.getOrderCountPerUser);
router.get("/q13", groupController.getAverageOrderValuePerUser);
router.get("/q14", groupController.getMaxOrderAmount);
router.get("/q15", groupController.getOrderCountByStatus);
router.get("/q16", groupController.getMonthlyRevenue);
router.get("/q17", groupController.getTopUsersBySpending);
router.get("/q18", groupController.getProductsSoldPerCategory);
router.get("/q19", groupController.getDuplicateUsersByEmail);
router.get("/q20", groupController.getQuantitySoldPerProduct);

export default router;
