// ── Password toggle ──
const togglePw = document.getElementById("togglePw");
const pwInput = document.getElementById("password");
togglePw.addEventListener("click", () => {
  const show = pwInput.type === "password";
  pwInput.type = show ? "text" : "password";
  togglePw.textContent = show ? "🙈" : "👁️";
});

// ── Toast helper ──
function showToast(msg, isError = false) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.className = "toast" + (isError ? " error" : "") + " show";
  setTimeout(() => toast.classList.remove("show"), 3200);
}

// ── Inline validation helpers ──
function setError(groupId, errId, show) {
  document.getElementById(groupId).classList.toggle("has-error", show);
}

function validate() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const pw = document.getElementById("password").value;
  let ok = true;

  setError("group-name", "err-name", !name);
  setError(
    "group-email",
    "err-email",
    !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
  );
  setError("group-password", "err-password", pw.length < 8);

  if (
    !name ||
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    pw.length < 8
  )
    ok = false;
  return ok;
}

// ── Clear error on input ──
["name", "email", "password"].forEach((id) => {
  document.getElementById(id).addEventListener("input", () => {
    const group = document.getElementById("group-" + id);
    if (group) group.classList.remove("has-error");
  });
});

// ── Form submit ──
const form = document.getElementById("registerForm");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validate()) return;

  submitBtn.classList.add("loading");

  const data = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value,
  };

  try {
    const res = await fetch("http://localhost:8000/api/v1/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (res.ok) {
      showToast("🎉 " + (result.message || "Account created! Redirecting…"));
      setTimeout(() => (window.location.href = "login.html"), 1800);
    } else {
      showToast(result.message || "Registration failed. Try again.", true);
      submitBtn.classList.remove("loading");
    }
  } catch (error) {
    console.error(error);
    showToast("Something went wrong. Please try again.", true);
    submitBtn.classList.remove("loading");
  }
});
