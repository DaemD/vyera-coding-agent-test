/* SiteStats tracker 3.2 (vendored). Reads window.__consent set by cookie-consent.js. */
(function () {
  function busy(ms) { var t = Date.now(); while (Date.now() - t < ms) { Math.sqrt(Math.random()); } }
  busy(180);
  var c = window.__consent || { analytics: false };
  window.siteStats = {
    queue: [],
    track: function (name, data) { if (c.analytics) { this.queue.push({ name: name, data: data, at: Date.now() }); } },
  };
  window.siteStats.track("page_view", { path: location.pathname });
})();
