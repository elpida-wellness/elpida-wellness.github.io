// Consent for anything that would reach a third party.
// By default nothing does: fonts, scripts, photos and videos are all served from this site.
// Optional extras — YouTube thumbnails, and analytics only if you ever add some in config.js —
// load only after the visitor says yes, and stop again when they say no.
window.BLOOM_CONSENT = (() => {
  const KEY = "bloom-consent";
  const C = window.BLOOM_CONFIG || {};
  const hasAnalytics = !!C.analyticsSrc;
  let state = null;
  try { state = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  const subs = { media: [], analytics: [] };
  const revokes = { media: [], analytics: [] };
  const has = (cat) => !!(state && state[cat]);
  const save = (next) => {
    const before = state || {};
    state = { media: !!next.media, analytics: hasAnalytics && !!next.analytics, at: new Date().toISOString(), v: 1 };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    ["media", "analytics"].forEach((cat) => {
      if (state[cat] && !before[cat]) subs[cat].forEach((fn) => fn());
      if (!state[cat] && before[cat]) revokes[cat].forEach((fn) => fn());
    });
  };

  // analytics: never loaded unless configured AND accepted
  let analyticsTag = null;
  subs.analytics.push(() => {
    if (!hasAnalytics || analyticsTag) return;
    analyticsTag = document.createElement("script");
    analyticsTag.src = C.analyticsSrc; analyticsTag.defer = true;
    document.head.appendChild(analyticsTag);
  });
  revokes.analytics.push(() => { if (analyticsTag) location.reload(); }); // the only sure way to stop a loaded script

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let box = null;
  const close = () => { if (box) { box.remove(); box = null; } };
  const show = (detailed) => {
    close();
    box = document.createElement("section");
    box.className = "consent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Privacy choices");
    const policy = document.body.dataset.policy || "privacy.html";
    box.innerHTML = `
      <p class="consent-title">Your privacy</p>
      <p>Bloom Within has <b>no ads, no analytics and no tracking</b>, and sets no tracking cookies. Your settings and notes stay on this device.</p>
      <p>Video thumbnails come from YouTube, which would see your IP address — so they stay hidden unless you allow them.${hasAnalytics ? " We'd also like to count visits with privacy-friendly analytics, only if you agree." : ""}</p>
      ${detailed ? `<div class="consent-opts">
        <label><input type="checkbox" checked disabled> On-device settings <span>(needed for the site to remember your choices)</span></label>
        <label><input type="checkbox" id="cMedia" ${has("media") ? "checked" : ""}> YouTube video thumbnails</label>
        ${hasAnalytics ? `<label><input type="checkbox" id="cAnalytics" ${has("analytics") ? "checked" : ""}> Anonymous visit counting</label>` : ""}
      </div>` : ""}
      <div class="consent-actions">
        ${detailed
          ? `<button type="button" class="btn btn-solid" data-c="save">Save my choices</button>`
          : `<button type="button" class="btn btn-solid" data-c="all">Allow ${hasAnalytics ? "all" : "thumbnails"}</button>
             <button type="button" class="btn btn-solid" data-c="none">Keep it private</button>
             <button type="button" class="consent-link" data-c="more">Choose</button>`}
        <a class="consent-link" href="${esc(policy)}">Privacy policy</a>
      </div>`;
    document.body.appendChild(box);
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-c]"); if (!b) return;
      const c = b.dataset.c;
      if (c === "more") return show(true);
      if (c === "all") save({ media: true, analytics: true });
      if (c === "none") save({ media: false, analytics: false });
      if (c === "save") save({ media: box.querySelector("#cMedia").checked, analytics: hasAnalytics && box.querySelector("#cAnalytics").checked });
      close();
    });
  };

  const start = () => {
    if (!state) show(false);
    if (has("analytics")) subs.analytics.forEach((fn) => fn());
    document.querySelectorAll("[data-privacy-settings]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); show(true); }));
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  return {
    has,
    // run fn now if allowed, or as soon as it is; undo runs if consent is withdrawn
    onGrant(cat, fn, undo) { subs[cat].push(fn); if (undo) revokes[cat].push(undo); if (has(cat)) fn(); },
    open: () => show(true),
  };
})();
