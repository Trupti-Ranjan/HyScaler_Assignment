import express from "express";
import { getPersonalizedRecipes, saveRecipe, getRecipes } from "../controllers/recipeController.js";
import { verifyToken } from "../middleware/authMiddleware.js";


const router = express.Router();

router.get("/", getRecipes);
router.post("/save", verifyToken, saveRecipe);
router.get("/personalized", verifyToken, getPersonalizedRecipes);

export default router;