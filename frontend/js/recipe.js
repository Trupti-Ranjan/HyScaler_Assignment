function showToast(msg, type = "") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.className = "toast show " + type;
  setTimeout(() => (toast.className = "toast"), 3000);
}

function setLoading(show) {
  document.getElementById("loading").style.display = show ? "block" : "none";
}

function renderRecipes(data) {
  const container = document.getElementById("recipes");
  container.innerHTML = "";

  if (!data || data.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="icon">🍽️</div>
        <p>No recipes found. Try different filters.</p>
      </div>`;
    return;
  }

  data.forEach((recipe) => {
    // ── Ingredients ──
    const ingredients = recipe.extendedIngredients
      ? recipe.extendedIngredients.map((i) => i.original).join(", ")
      : "N/A";

    // ── Instructions ──
    const steps = recipe.analyzedInstructions?.[0]?.steps || [];
    const instructionHTML = steps.length
      ? steps.map((s) => `<li>${s.step}</li>`).join("")
      : "<li>No instructions available.</li>";

    // ── Nutrition ──
    const nutrients = recipe.nutrition?.nutrients || [];
    const calories = nutrients.find((n) => n.name === "Calories");
    const protein = nutrients.find((n) => n.name === "Protein");
    const carbs = nutrients.find((n) => n.name === "Carbohydrates");

    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}" />
      <div class="recipe-body">

        <h3 class="recipe-title">${recipe.title}</h3>

        <!-- Cook time & servings -->
        <div class="recipe-meta">
          ${recipe.readyInMinutes ? `<span>⏱ ${recipe.readyInMinutes} min</span>` : ""}
          ${recipe.servings ? `<span>🍽 ${recipe.servings} servings</span>` : ""}
        </div>

        <!-- Nutrition pills -->
        ${
          calories
            ? `
        <div class="nutrition-row">
          <span class="nutrient">${Math.round(calories.amount)} kcal</span>
          ${protein ? `<span class="nutrient">Protein ${Math.round(protein.amount)}g</span>` : ""}
          ${carbs ? `<span class="nutrient">Carbs ${Math.round(carbs.amount)}g</span>` : ""}
        </div>`
            : ""
        }

        <!-- Ingredients (collapsible) -->
        <details class="details-block">
          <summary>🧂 Ingredients</summary>
          <p class="details-content">${ingredients}</p>
        </details>

        <!-- Instructions (collapsible) -->
        <details class="details-block">
          <summary>📋 Instructions</summary>
          <ol class="details-content instructions-list">${instructionHTML}</ol>
        </details>

        <!-- Actions -->
        <div class="recipe-actions">
          <button class="btn btn-secondary" onclick="saveRecipe(${recipe.id})">❤️ Save</button>
          <button class="btn btn-secondary" onclick="loadReviews(${recipe.id})">💬 Reviews</button>
        </div>

        <!-- Review form -->
        <div class="review-form">
          <input type="number" id="rating-${recipe.id}"  placeholder="Rating (1–5)" min="1" max="5" />
          <input type="text"   id="comment-${recipe.id}" placeholder="Write a comment…" />
          <button class="btn btn-primary" onclick="addReview(${recipe.id})">Submit Review</button>
        </div>

        <div class="reviews-container" id="reviews-${recipe.id}"></div>
      </div>
    `;

    container.appendChild(card);
  });
}

async function getRecipes() {
  const search = document.getElementById("search").value;
  const cuisine = document.getElementById("cuisine").value;
  const diet = document.getElementById("diet").value;
  const time = document.getElementById("time").value;

  const url = `http://localhost:8000/api/v1/recipes?search=${search}&cuisine=${cuisine}&diet=${diet}&maxTime=${time}`;

  setLoading(true);

  try {
    const res = await fetch(url);
    const data = await res.json();
    renderRecipes(data, true); // show review form on search results
  } catch (error) {
    console.error(error);
    showToast("Failed to load recipes.", "error");
  } finally {
    setLoading(false);
  }
}

async function getPersonalized() {
  const token = localStorage.getItem("token");

  setLoading(true);

  try {
    const res = await fetch(
      "http://localhost:8000/api/v1/recipes/personalized",
      {
        headers: { Authorization: token },
      },
    );
    const data = await res.json();
    renderRecipes(data, false);
  } catch (error) {
    console.error(error);
    showToast("Failed to load recommendations.", "error");
  } finally {
    setLoading(false);
  }
}

async function saveRecipe(recipeId) {
  const token = localStorage.getItem("token");

  try {
    const res = await fetch("http://localhost:8000/api/v1/recipes/save", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: token },
      body: JSON.stringify({ recipeId }),
    });
    const data = await res.json();
    showToast(data.message || "Recipe saved!", "success");
  } catch (error) {
    console.error(error);
    showToast("Could not save recipe.", "error");
  }
}

async function addReview(recipeId) {
  const token = localStorage.getItem("token");
  const rating = document.getElementById(`rating-${recipeId}`).value;
  const comment = document.getElementById(`comment-${recipeId}`).value;

  try {
    const res = await fetch("http://localhost:8000/api/v1/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: token },
      body: JSON.stringify({ recipeId, rating, comment }),
    });
    const data = await res.json();
    showToast(data.message || "Review submitted!", "success");

    document.getElementById(`rating-${recipeId}`).value = "";
    document.getElementById(`comment-${recipeId}`).value = "";
  } catch (error) {
    console.error(error);
    showToast("Could not submit review.", "error");
  }
}

async function loadReviews(recipeId) {
  const container = document.getElementById(`reviews-${recipeId}`);
  container.innerHTML =
    '<p style="font-size:0.8rem;color:#7a6252">Loading…</p>';

  try {
    const res = await fetch(
      `http://localhost:8000/api/v1/reviews?recipeId=${recipeId}`,
    );
    const data = await res.json();

    if (data.length === 0) {
      container.innerHTML =
        '<p style="font-size:0.8rem;color:#7a6252">No reviews yet.</p>';
      return;
    }

    container.innerHTML = data
      .map(
        (review) => `
            <div class="review-item">⭐ ${review.rating} — ${review.comment}</div>
          `,
      )
      .join("");
  } catch (error) {
    console.error(error);
    container.innerHTML =
      '<p style="font-size:0.8rem;color:#c0392b">Could not load reviews.</p>';
  }
}
