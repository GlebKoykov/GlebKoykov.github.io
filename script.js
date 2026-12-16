/* ==========================================================================
   Progressive enhancement only - the site is fully usable with JS disabled.
   1. Puts the current year in the footer (static fallback is in the HTML).
   2. Puts the age in the hero facts, counted from the date of birth carried in
      the element's data-age attribute (1999-12-23). Only the number of years is
      written, so the row still reads "26 years old" with JS off.
   ========================================================================== */

(function () {
  var yearSlot = document.querySelector("[data-year]");
  if (yearSlot) {
    yearSlot.textContent = String(new Date().getFullYear());
  }

  var ageSlot = document.querySelector("[data-age]");
  if (ageSlot) {
    var born = ageSlot.getAttribute("data-age").split("-").map(Number);
    var today = new Date();
    var age = today.getFullYear() - born[0];
    /* the birthday has not come round yet this year - and the age stays whole
       years only, no months, so it steps on the day itself */
    if (
      today.getMonth() + 1 < born[1] ||
      (today.getMonth() + 1 === born[1] && today.getDate() < born[2])
    ) {
      age -= 1;
    }
    ageSlot.textContent = String(age);
  }
})();
