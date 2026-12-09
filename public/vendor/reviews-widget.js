/* ReviewStars embed 2.0 (vendored). Shows the review score in #reviews. */
(function () {
  function busy(ms) { var t = Date.now(); while (Date.now() - t < ms) { Math.sqrt(Math.random()); } }
  busy(380);
  function draw() {
    var el = document.getElementById("reviews");
    if (!el) return;
    busy(120);
    el.textContent = "★★★★★ 4.9 from 212 reviews";
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", draw); } else { draw(); }
})();
