import db from "../db.js";

export const addReview = (req, res) => {
  const userId = req.user.id;
  const { recipeId, rating, comment } = req.body;

  console.log(req.user)
  console.log(recipeId, rating, comment)

  const sql =
    "INSERT INTO reviews (user_id, recipe_id, rating, comment) VALUES (?, ?, ?, ?)";

  db.query(sql, [userId, recipeId, rating, comment], (err) => {
    if (err) {
      return res.status(500).json({ message: "Error adding review" });
    }

    res.json({ message: "Review added ⭐" });
  });
};

export const getReviews = (req, res) => {
  const { recipeId } = req.query;

  const sql = "SELECT * FROM reviews WHERE recipe_id = ?";

  db.query(sql, [recipeId], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching reviews" });
    }

    res.json(result);
  });
};