const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

const updateThemeToggle = () => {
  const isDarkMode = document.body.classList.contains("dark-mode");

  if (!themeToggle) {
    return;
  }

  themeToggle.setAttribute("aria-pressed", String(isDarkMode));
  themeToggle.setAttribute(
    "aria-label",
    isDarkMode ? "Switch to light mode" : "Switch to dark mode",
  );
};

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDarkMode = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  updateThemeToggle();
});

updateThemeToggle();
