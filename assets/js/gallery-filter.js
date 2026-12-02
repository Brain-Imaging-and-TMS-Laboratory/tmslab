// Gallery "show all" toggles — vanilla JS, no dependencies.
// Each collection row shows its first five photos. The "+N" badge
// on the last tile and the "Show all N photos" link under the row
// both reveal the rest ([data-gallery-more]); the link also hides
// them again.

(function () {
  const sections = Array.from(document.querySelectorAll("[data-gallery-section]"));

  sections.forEach(function (section) {
    const more = section.querySelector("[data-gallery-more]");
    const toggle = section.querySelector("[data-gallery-toggle]");
    const badge = section.querySelector("[data-gallery-expand]");
    if (!more || !toggle) return;

    function set(open) {
      more.hidden = !open;
      if (badge) badge.hidden = open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = toggle.getAttribute(open ? "data-label-less" : "data-label-more");
    }

    toggle.addEventListener("click", function () {
      const open = more.hidden;
      set(open);
      if (!open) section.scrollIntoView({ block: "start" });
    });

    if (badge) {
      badge.addEventListener("click", function (e) {
        e.stopPropagation(); // don't open the lightbox for the tile underneath
        set(true);
      });
      badge.addEventListener("keydown", function (e) {
        e.stopPropagation();
      });
    }
  });
})();
