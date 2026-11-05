// Runs before the page draws: marks JavaScript as available and applies a saved colour theme without a flash.
document.documentElement.classList.add("js", "loading");
try { const t = localStorage.getItem("bloom-theme"); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
