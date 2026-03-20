# 🍜 ForkNote — Recipe Finder & Review App
 
A full-stack web application where users can search recipes, view detailed nutritional information, save favourites, and leave reviews. Recipe data is fetched from the Spoonacular API with localStorage caching to minimise API calls.
 
---
 
## ✨ Features
 
- 🔐 User registration and login with JWT authentication
- 🔍 Search recipes by name, cuisine, diet, and max cooking time
- 🔥 Personalised recipe recommendations
- 🧂 Full recipe details — ingredients, step-by-step instructions, cook time, servings
- 🥗 Nutritional info — calories, protein, and carbs per recipe
- ❤️ Save favourite recipes to your account
- ⭐ Submit and view reviews for any recipe
- ⚡ localStorage caching — repeated searches load instantly without hitting the API
- 📱 Responsive design
 
---

## 🛠 Tech Stack
 
| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Authentication | JWT (JSON Web Tokens) |
| Recipe Data | Spoonacular API |
| Caching | localStorage (frontend) |

---

## 📁 Project Structure

```
├── 📁 backend
│   ├── 📁 controllers
│   │   ├── 📄 recipeController.js
│   │   ├── 📄 reviewController.js
│   │   └── 📄 userController.js
│   ├── 📁 middleware
│   │   └── 📄 authMiddleware.js
│   ├── 📁 routes
│   │   ├── 📄 recipeRoutes.js
│   │   ├── 📄 reviewRoutes.js
│   │   └── 📄 userRoutes.js
│   ├── ⚙️ .gitignore
│   ├── 📄 db.js
│   ├── ⚙️ package-lock.json
│   ├── ⚙️ package.json
│   └── 📄 server.js
├── 📁 frontend
│   ├── 📁 projectImage
│   ├── 📁 js
│   │   ├── 📄 auth.js
│   │   ├── 📄 login.js
│   │   └── 📄 recipe.js
│   ├── 🎨 dashboard.css
│   ├── 🌐 dashboard.html
│   ├── 🎨 login.css
│   ├── 🌐 login.html
│   ├── 🎨 register.css
│   └── 🌐 register.html
└── 📝 readme.md
```

---

## ⚙️ Setup & Installation
 
### Prerequisites
- Node.js installed
- A [Spoonacular API key](https://spoonacular.com/food-api) (free)
 
### 1. Clone the repository
 
```bash
git clone https://github.com/yourname/forknote.git
cd forknote
```
 
### 2. Install backend dependencies
 
```bash
cd backend
npm install
```
 
### 3. Create a `.env` file in the backend folder
 
```env
SPOON_API_KEY=your_spoonacular_api_key
JWT_SECRET=your_jwt_secret
PORT=8000
```
 
### 4. Start the backend server
 
```bash
npm start
```
 
Server runs at `http://localhost:8000`
 
### 5. Open the frontend
 
Open `frontend/register.html` in your browser — no build step needed.
 
---

## 📸 Screenshots
 
| Register | Login | Dashboard |
|---|---|---|
| ![Register](frontend/projectImage/register.png) | 
| ![Login](frontend/projectImage/login.png) | 
| ![Dashboard](frontend/projectImage/dashboard.png) |
 
---
