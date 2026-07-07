(function () {
  "use strict";

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".swatch[data-target]"));
  var monogram = document.querySelector(".monogram[data-target]");
  var panels = Array.prototype.slice.call(document.querySelectorAll(".panel[id]"));
  var validIds = panels.map(function (p) { return p.id; });

  function activate(id, opts) {
    opts = opts || {};
    if (validIds.indexOf(id) === -1) id = "home";

    panels.forEach(function (panel) {
      var isMatch = panel.id === id;
      panel.hidden = !isMatch;
      if (isMatch) {
        // restart the entrance animation each time a panel is shown
        panel.style.animation = "none";
        // eslint-disable-next-line no-unused-expressions
        panel.offsetHeight;
        panel.style.animation = "";
      }
    });

    tabs.forEach(function (tab) {
      var isMatch = tab.getAttribute("data-target") === id;
      tab.setAttribute("aria-selected", isMatch ? "true" : "false");
    });

    if (opts.updateHistory !== false) {
      var url = "#" + id;
      if (window.location.hash !== url) {
        window.history.pushState({ tab: id }, "", url);
      }
    }

    if (opts.moveFocus) {
      var panelEl = document.getElementById(id);
      if (panelEl) panelEl.focus({ preventScroll: false });
    }

    if (opts.scroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activate(tab.getAttribute("data-target"), { moveFocus: true, scroll: true });
    });
  });

  if (monogram) {
    monogram.addEventListener("click", function (e) {
      e.preventDefault();
      activate("home", { moveFocus: true, scroll: true });
    });
  }

  window.addEventListener("popstate", function () {
    var id = (window.location.hash || "#home").replace("#", "");
    activate(id, { updateHistory: false });
  });

  // initial state from URL hash (supports deep-linking / GitHub Pages anchors)
  var initial = (window.location.hash || "#home").replace("#", "");
  activate(initial, { updateHistory: false });

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
