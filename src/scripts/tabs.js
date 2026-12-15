// Tabs from 1024px, an accordion below, over the same panels. Shared by
// /projects and /resume: each page inlines this file (`?raw` + `set:html`
// on an `is:inline` script) right after the markup, so it runs before first
// paint and the no-JS layout never flashes. Plain ES5 on purpose: it ships
// as written, unbundled and unminified.
//
// Markup, inside a [data-tabs] root:
//   [data-tabs-list]  the tab list (shown from 1024px)
//   [data-tab]        one tab per item, in order
//   [data-item]       one section per item, wrapping its accordion row and panel
//   [data-acc]        the accordion row's <button> (shown under 1024px)
//   [data-panel]      the item's content
//   [data-js-only]    hidden in the HTML, shown once this runs
//   [data-no-js]      shown in the HTML, hidden once this runs
// Options, as attributes on the root:
//   data-tabs-hash    selecting writes #<item id> to the URL (replaceState);
//                     a hash on load or hashchange selects that item and
//                     scrolls to it (/projects#slug)
//   data-tabs-hover   from 1024px, hovering or focusing a tab selects it,
//                     and the panel keeps the last one when the pointer leaves
//
// One item is selected at a time (`cur`; -1 is "all closed", which only the
// accordion allows). From 1024px the list is an ARIA vertical tablist with a
// roving tabindex: arrows, Home and End move and select. Below 1024px each
// panel is a region labelled by its accordion button. The root gets
// [data-js] so CSS can tell the enhanced layout from the no-JS one.
(function () {
  var wide = matchMedia("(min-width: 1024px)");
  var still = matchMedia("(prefers-reduced-motion: reduce)");

  [].forEach.call(document.querySelectorAll("[data-tabs]"), function (root) {
    var all = function (s) { return [].slice.call(root.querySelectorAll(s)); };
    var list = root.querySelector("[data-tabs-list]");
    var tabs = all("[data-tab]"), accs = all("[data-acc]"), panels = all("[data-panel]"), items = all("[data-item]");
    var useHash = root.hasAttribute("data-tabs-hash");
    var hover = root.hasAttribute("data-tabs-hover");
    var cur = 0;

    list.setAttribute("role", "tablist");
    list.setAttribute("aria-orientation", "vertical");
    tabs.forEach(function (t, i) {
      // A wrapper between the list and its tab (an <li>) drops out of the tree.
      if (t.parentNode !== list) t.parentNode.setAttribute("role", "presentation");
      t.setAttribute("role", "tab");
      t.setAttribute("aria-controls", panels[i].id);
    });
    all("[data-js-only]").forEach(function (el) { el.hidden = false; });
    all("[data-no-js]").forEach(function (el) { el.hidden = true; });
    root.setAttribute("data-js", "");

    function render() {
      var w = wide.matches;
      if (w && cur < 0) cur = 0;
      panels.forEach(function (p, i) {
        var on = i === cur;
        p.hidden = !on;
        p.setAttribute("role", w ? "tabpanel" : "region");
        p.setAttribute("aria-labelledby", (w ? tabs : accs)[i].id);
        if (w) p.tabIndex = 0; else p.removeAttribute("tabindex");
        tabs[i].setAttribute("aria-selected", on);
        tabs[i].tabIndex = on ? 0 : -1;
        accs[i].setAttribute("aria-expanded", on);
      });
    }

    function show(i, fromUrl) {
      if (i === cur) return;
      cur = i;
      render();
      if (useHash && !fromUrl) history.replaceState(null, "", i < 0 ? location.pathname + location.search : "#" + items[i].id);
      if (i >= 0 && !still.matches) panels[i].animate({ opacity: [0, 1] }, { duration: 150, easing: "ease-out" });
    }

    function fromHash() {
      if (!useHash) return -1;
      var id = decodeURIComponent(location.hash.slice(1));
      for (var i = 0; i < items.length; i++) if (items[i].id === id) return i;
      return -1;
    }

    tabs.forEach(function (t, i) {
      t.addEventListener("click", function (e) {
        e.preventDefault();
        show(i);
        // Switching from far down a long panel: bring the new one's top back.
        if (items[i].getBoundingClientRect().top < 76) items[i].scrollIntoView();
      });
      if (hover) {
        t.addEventListener("mouseenter", function () { if (wide.matches) show(i); });
        t.addEventListener("focus", function () { show(i); });
      }
    });

    list.addEventListener("keydown", function (e) {
      var n = tabs.length, i = tabs.indexOf(document.activeElement), j;
      if (i < 0) return;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") j = (i + 1) % n;
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") j = (i - 1 + n) % n;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = n - 1;
      else if (e.key === " ") j = i;
      else return;
      e.preventDefault();
      tabs[j].focus();
      show(j);
    });

    // Opening a row closes the one above it, which would pull this row
    // up the screen: scroll by the difference so it stays put.
    accs.forEach(function (a, i) {
      a.addEventListener("click", function () {
        var top = a.getBoundingClientRect().top;
        show(i === cur ? -1 : i);
        scrollBy(0, a.getBoundingClientRect().top - top);
      });
    });

    var start = fromHash();
    cur = start < 0 ? 0 : start;
    render();
    if (start >= 0) items[start].scrollIntoView();

    if (useHash) {
      addEventListener("hashchange", function () {
        var i = fromHash();
        if (i < 0) return;
        show(i, true);
        items[i].scrollIntoView();
      });
    }
    wide.addEventListener("change", render);
  });
})();
