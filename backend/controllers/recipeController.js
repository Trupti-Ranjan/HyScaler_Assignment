import fetch from "node-fetch";
import db from "../db.js";

export const getRecipes = async (req, res) => {
  try {
    const { search = "chicken", cuisine, diet, maxTime } = req.query;

    let url = `https://api.spoonacular.com/recipes/complexSearch?query=${search}&apiKey=${process.env.SPOON_API_KEY}&addRecipeInformation=true&addRecipeNutrition=true`;

    if (cuisine) url += `&cuisine=${cuisine}`;
    if (diet)    url += `&diet=${diet}`;
    if (maxTime) url += `&maxReadyTime=${maxTime}`;

    const response = await fetch(url);
    const data     = await response.json();

    res.json(data.results); // now each recipe has ingredients, instructions, nutrition
  } catch (error) {
    res.status(500).json({ message: "Error fetching recipes" });
  }
};

export const saveRecipe = (req, res) => {
  const userId = req.user.id;
  const { recipeId } = req.body;

  const sql = "INSERT INTO saved_recipes (user_id, recipe_id) VALUES (?, ?)";

  db.query(sql, [userId, recipeId], (err) => {
    if (err) {
      return res.status(500).json({ message: "Error saving recipe" });
    }

    res.json({ message: "Recipe saved ❤️" });
  });
};

export const getPersonalizedRecipes = (req, res) => {
  const userId = req.user.id;

  const sql = "SELECT dietary_preferences FROM users WHERE id = ?";

  db.query(sql, [userId], async (err, result) => {
    if (err) return res.status(500).json({ message: "Error" });

    const diet = result[0].dietary_preferences || "vegetarian";

    const response = await fetch(
      `https://api.spoonacular.com/recipes/complexSearch?diet=${diet}&apiKey=${process.env.SPOON_API_KEY}`
    );

    const data = await response.json();

    res.json(data.results);
  });
};