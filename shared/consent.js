// Consent for anything that would reach a third party.
// Today nothing does: fonts, scripts, photos, video thumbnails, album covers and videos are all served
// from this site, so there is nothing to ask and no privacy card is shown.
// If you ever add analytics in config.js, the card appears, and the analytics script loads only after
// a visitor says yes — and stops again (by reloading the page) if they change their mind.
window.BLOOM_CONSENT = (() => {
  const KEY = "elpida-consent";
  const C = window.BLOOM_CONFIG || {};
  const hasAnalytics = !!C.analyticsSrc;
  let state = null;
  try { state = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  const allowed = () => !!(hasAnalytics && state && state.analytics);

  let analyticsTag = null;
  const loadAnalytics = () => {
    if (!hasAnalytics || analyticsTag) return;
    analyticsTag = document.createElement("script");
    analyticsTag.src = C.analyticsSrc; analyticsTag.defer = true;
    document.head.appendChild(analyticsTag);
  };
  const save = (yes) => {
    const was = allowed();
    state = { analytics: !!yes, at: new Date().toISOString(), v: 2 };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    if (yes) loadAnalytics();
    else if (was && analyticsTag) location.reload(); // the only sure way to stop a loaded script
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let box = null;
  const close = () => { if (box) { box.remove(); box = null; } };
  const show = () => {
    if (!hasAnalytics) return;
    close();
    box = document.createElement("section");
    box.className = "consent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Privacy choices");
    const policy = document.body.dataset.policy || "privacy.html";
    box.innerHTML = `
      <p class="consent-title">Your privacy</p>
      <p>Elpida has <b>no ads and no tracking</b>, and your settings and notes stay on this device.</p>
      <p>We'd like to count visits with privacy-friendly analytics, so we know the site is helping — only if you agree.</p>
      <div class="consent-actions">
        <button type="button" class="btn btn-solid" data-c="yes">That's fine</button>
        <button type="button" class="btn btn-solid" data-c="no">No, thank you</button>
        <a class="consent-link" href="${esc(policy)}">Privacy policy</a>
      </div>`;
    document.body.appendChild(box);
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-c]"); if (!b) return;
      save(b.dataset.c === "yes");
      close();
    });
  };

  const start = () => {
    // the "Privacy settings" link only makes sense when there is something to choose
    document.querySelectorAll("[data-privacy-settings]").forEach((b) => {
      if (hasAnalytics) { b.addEventListener("click", (e) => { e.preventDefault(); show(); }); return; }
      const sep = b.previousSibling;
      if (sep && sep.nodeType === 3) sep.textContent = sep.textContent.replace(/\s*·\s*$/, "");
      b.remove();
    });
    if (!hasAnalytics) return;
    if (!state || state.v !== 2) show();
    else if (allowed()) loadAnalytics();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  return { allowed, open: show };
})();
