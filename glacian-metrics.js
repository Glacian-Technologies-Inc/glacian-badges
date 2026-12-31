/* Glacian Live Milestone Metrics Embed (auto-generated)
 * Usage:
 *   <span data-glacian-metric="models">19,000+</span> Equipment Models across
 *   <span data-glacian-metric="oems">100+</span> OEM Manufacturers
 *   <script src="https://visganesh.github.io/glacian-badges/glacian-metrics.js" defer></script>
 */
(function () {
  var fallback = {"timestamp_utc": "2026-12-31T14:42:09.068093+00:00", "equipment_models_milestone": 19000, "equipment_models_label": "19,000+", "equipment_models_increment": 100, "oem_manufacturers_milestone": 100, "oem_manufacturers_label": "100+", "oem_manufacturers_increment": 5, "categories": 12, "min_r2": 0.9905};
  function applyMetrics(data) {
    var map = {
      "models": data.equipment_models_label,
      "equipment-models": data.equipment_models_label,
      "oems": data.oem_manufacturers_label,
      "oem-manufacturers": data.oem_manufacturers_label,
      "categories": String(data.categories),
      "min-r2": Number(data.min_r2).toFixed(4)
    };
    document.querySelectorAll("[data-glacian-metric]").forEach(function (el) {
      var key = (el.getAttribute("data-glacian-metric") || "").toLowerCase().trim();
      if (Object.prototype.hasOwnProperty.call(map, key)) {
        el.textContent = map[key];
      }
    });
    window.GlacianMetrics = data;
  }

  var scriptEl = document.currentScript;
  var jsonUrl = "https://visganesh.github.io/glacian-badges/milestones.json";
  if (scriptEl && scriptEl.src) {
    try {
      jsonUrl = new URL("milestones.json", scriptEl.src).href;
    } catch (e) {}
  }

  function boot() {
    applyMetrics(fallback);
    if (typeof fetch === "function") {
      fetch(jsonUrl, { cache: "no-cache" })
        .then(function (r) { return r.ok ? r.json() : fallback; })
        .then(applyMetrics)
        .catch(function () {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
