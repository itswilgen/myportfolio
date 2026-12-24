// Runs before the page is drawn, so the saved theme shows without a flash.
(() => {
  let saved = "system";
  try { saved = localStorage.getItem("wg-theme") || "system"; } catch { /* Storage can be disabled. */ }
  const dark = saved === "dark" || (saved === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.dataset.theme = saved;
})();
