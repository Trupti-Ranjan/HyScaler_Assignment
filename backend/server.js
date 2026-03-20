import dotenv from "dotenv";
dotenv.config();
import express from "express";
import db from "./db.js";
import userRoutes from "./routes/userRoutes.js";
import cors from "cors";
import { verifyToken } from "./middleware/authMiddleware.js";
import recipeRoutes from "./routes/recipeRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";


const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/recipes", recipeRoutes);
app.use("/api/v1/reviews", reviewRoutes);


app.get("/api/protected", verifyToken, (req, res) => {
  res.json({
    message: "Protected data accessed 🔐",
    user: req.user,
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
