/*
  Decides whether this visit gets the phone version of the site.
  Loaded in <head> on every page, before anything is drawn. Phones (upright or
  on their side) get window.POM_PHONE = true and the class "phone" on <html>;
  home.js, page.js and intro.js stand down and phone.js / intro-phone.js run.
*/
(function () {
  var query = window.matchMedia("(max-width: 768px), (max-height: 520px) and (max-width: 1000px)");
  window.POM_PHONE = query.matches;
  if (query.matches) document.documentElement.classList.add("phone");
  // The two versions are built differently, so crossing over starts the page again.
  var crossed = function () { if (query.matches !== window.POM_PHONE) location.reload(); };
  if (query.addEventListener) query.addEventListener("change", crossed); else query.addListener(crossed);
})();
