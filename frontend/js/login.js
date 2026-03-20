// ── Toast helper ──
function showToast(msg, isError = false) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.className = "toast show" + (isError ? " error" : "");
  setTimeout(() => (toast.className = "toast"), 3000);
}

// ── Validation helper ──
function validate() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  let valid = true;

  // Email check
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("email").classList.add("error");
    document.getElementById("err-email").classList.add("show");
    valid = false;
  } else {
    document.getElementById("email").classList.remove("error");
    document.getElementById("err-email").classList.remove("show");
  }

  // Password check
  if (!password) {
    document.getElementById("password").classList.add("error");
    document.getElementById("err-password").classList.add("show");
    valid = false;
  } else {
    document.getElementById("password").classList.remove("error");
    document.getElementById("err-password").classList.remove("show");
  }

  return valid;
}

// ── Clear errors on input ──
document.getElementById("email").addEventListener("input", () => {
  document.getElementById("email").classList.remove("error");
  document.getElementById("err-email").classList.remove("show");
});

document.getElementById("password").addEventListener("input", () => {
  document.getElementById("password").classList.remove("error");
  document.getElementById("err-password").classList.remove("show");
});

// ── Form submit ──
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  // Stop if validation fails
  if (!validate()) return;

  const submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = true;
  submitBtn.textContent = "Logging in…";

  const data = {
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value,
  };

  try {
    const res = await fetch("http://localhost:8000/api/v1/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (result.token) {
      localStorage.setItem("token", result.token);
      showToast("Login successful! Redirecting…");
      setTimeout(() => (window.location.href = "dashboard.html"), 1500);
    } else {
      showToast(result.message || "Invalid credentials.", true);
      submitBtn.disabled = false;
      submitBtn.textContent = "Login";
    }
  } catch (error) {
    console.error(error);
    showToast("Something went wrong. Try again.", true);
    submitBtn.disabled = false;
    submitBtn.textContent = "Login";
  }
});
