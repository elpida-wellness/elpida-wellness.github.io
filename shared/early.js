// Never let another site show this page inside a frame (protects against clickjacking).
if (window.top !== window.self) {
  try { window.top.location.replace(window.location.href); } catch (e) { document.documentElement.style.display = "none"; }
}

// Everyone starts fresh under the Elpida name: delete anything saved back when the site was Bloom Within.
try { Object.keys(localStorage).filter((k) => k.startsWith("bloom-")).forEach((k) => localStorage.removeItem(k)); } catch (e) {}

// Runs before the page draws: marks JavaScript as available and applies a saved colour theme without a flash.
document.documentElement.classList.add("js", "loading");
try { const t = localStorage.getItem("elpida-theme"); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
