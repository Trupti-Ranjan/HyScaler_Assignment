import express from "express";
import { addReview, getReviews } from "../controllers/reviewController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, addReview);
router.get("/", getReviews);

export default router;