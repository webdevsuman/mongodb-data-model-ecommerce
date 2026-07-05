import { Router } from "express";
import lookupController from "../controllers/lookupController.js";

const router = Router();

router.get("/q1", lookupController.getUsersWithOrders);
router.get("/q2", lookupController.getOrdersWithUserDetails);
router.get("/q3", lookupController.getUsersWithAtLeastOneOrder);
router.get("/q4", lookupController.getUsersWithNoOrders);
router.get("/q5", lookupController.getOrdersWithItems);
router.get("/q6", lookupController.getOrdersWithProducts);
router.get("/q7", lookupController.getOrderSummary);
router.get("/q8", lookupController.getOrdersWithPayments);
router.get("/q9", lookupController.getUnpaidOrders);
router.get("/q10", lookupController.getUsersWithLatestOrder);

export default router;
