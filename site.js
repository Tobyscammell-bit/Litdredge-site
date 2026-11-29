(function () {
  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  var yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();
})();

function ldEscape(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function ldGameCard(g) {
  var live = g.status === "live";
  return (
    '<a class="game-card" href="/games/' + ldEscape(g.slug) + '" style="--glow:' + ldEscape(g.glow || "") + '">' +
      '<span class="status ' + (live ? "live" : "soon") + '">' + (live ? "Play now" : "Surfacing soon") + "</span>" +
      "<h3>" + ldEscape(g.title) + "</h3>" +
      '<div class="text">' + ldEscape(g.text) + "</div>" +
      '<div class="author">' + ldEscape(g.author) + "</div>" +
      '<div class="themes">' + g.themes.slice(0, 3).map(function (t) { return "<span>" + ldEscape(t) + "</span>"; }).join("") + "</div>" +
      '<div class="foot"><span>' + (live ? "Start dredging" : "View details") + '</span><span class="arrow">→</span></div>' +
    "</a>"
  );
}

function ldMoreCard(count) {
  var remaining = Math.max(0, (window.LITDREDGE_PLANNED_TOTAL || 0) - count);
  if (!remaining) return "";
  return (
    '<a class="game-card more" href="/pricing/#order">' +
      '<div class="big">+' + remaining + "</div>" +
      "<p>More GCSE set texts on the way — every licence includes new titles as they launch.</p>" +
    "</a>"
  );
}
