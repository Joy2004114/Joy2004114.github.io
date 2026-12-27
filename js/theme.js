(function () {
  "use strict";

  const root = document.documentElement;
  const storageKey = "joy-das-theme";

  // Apply the saved theme before the stylesheet loads.
  let theme = "light";
  try {
    if (localStorage.getItem(storageKey) === "dark") theme = "dark";
  } catch {
    // Storage may be disabled or unavailable on local files.
  }
  root.dataset.theme = theme;

  document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.querySelector(".theme-toggle");
    toggle.setAttribute("aria-checked", String(theme === "dark"));
    toggle.hidden = false;

    toggle.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      root.classList.add("theme-changing");
      root.dataset.theme = theme;
      toggle.setAttribute("aria-checked", String(theme === "dark"));

      // Restore hover transitions after the new colors have painted together.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => root.classList.remove("theme-changing"));
      });

      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // Keep the selection active for this page even if it cannot be saved.
      }
    });
  });
})();
