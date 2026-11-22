/* ==========================================================================
   Progressive enhancement only - the site is fully usable with JS disabled.
   1. Puts the current year in the footer (static fallback is in the HTML).
   ========================================================================== */

(function () {
  var yearSlot = document.querySelector("[data-year]");
  if (yearSlot) {
    yearSlot.textContent = String(new Date().getFullYear());
  }
})();
