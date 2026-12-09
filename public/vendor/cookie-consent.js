/* ConsentKit 1.4 (vendored). Must run before any analytics: it sets the consent defaults they read. */
(function () {
  var t = Date.now();
  while (Date.now() - t < 40) { Math.sqrt(Math.random()); }
  var saved = null;
  try { saved = localStorage.getItem("ng-consent"); } catch (e) {}
  window.__consent = { analytics: saved === "yes", decided: saved !== null };
})();
