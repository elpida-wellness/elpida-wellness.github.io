// Never let another site show this page inside a frame (protects against clickjacking).
// Hide the page first, then try to open it in its own tab. Modern browsers often block that jump
// silently, so hiding — not the jump — is what actually protects visitors.
if (window.top !== window.self) {
  document.documentElement.style.display = "none";
  try { window.top.location.replace(window.location.href); } catch (e) {}
}

// Everyone starts fresh under the Elpida name: delete anything saved back when the site was Bloom Within.
try { Object.keys(localStorage).filter((k) => k.startsWith("bloom-")).forEach((k) => localStorage.removeItem(k)); } catch (e) {}

// Runs before the page draws: marks JavaScript as available and applies a saved colour theme without a flash.
document.documentElement.classList.add("js", "loading");
try { const t = localStorage.getItem("elpida-theme"); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
