// Privacy page: fills in your details from config.js, and lets visitors wipe what the site saved on their device.
(() => {
  const C = window.BLOOM_CONFIG || {};
  window.BLOOM_COMMON.quickExit(document.getElementById("quickExit"));
  document.querySelectorAll("[data-fill]").forEach((el) => {
    const v = C[el.dataset.fill];
    if (!v) return;
    if (el.hasAttribute("data-link")) {
      const a = document.createElement("a");
      a.href = `mailto:${v}`; a.textContent = v;
      el.replaceChildren(a);
    } else el.textContent = v;
  });
  document.getElementById("clearData").addEventListener("click", () => {
    let n = 0;
    try {
      Object.keys(localStorage).filter((k) => k.startsWith("bloom-")).forEach((k) => { localStorage.removeItem(k); n++; });
    } catch (e) {}
    document.getElementById("clearMsg").textContent = n
      ? "Done. Everything Bloom Within saved on this device has been deleted."
      : "There was nothing saved on this device.";
  });
})();
