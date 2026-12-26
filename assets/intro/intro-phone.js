/*
  Our story on phones: the same story as intro.js tells, laid out as a picture
  book. Every picture sits above its own words, so nothing slides behind the
  text, and the pups' photos are a row to swipe instead of a scroll-by.
  All words and photos are taken from intro.html and all drawings from art.js,
  so an edit there changes both versions.
*/
(function () {
  if (!window.POM_PHONE) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  try { history.scrollRestoration = "auto"; } catch (e) {}

  var IMG = "assets/intro/img/", PUPS = "assets/intro/pups/";
  var pup = function (id) { return '<img src="' + PUPS + id + '.webp" alt="" loading="lazy">'; };

  /* words of one or more chapter cards; the first may bring the heading */
  function words() {
    var cards = Array.prototype.map.call(arguments, function (key) { return $('.card[data-card="' + key + '"]'); });
    var h = $("h2", cards[0]);
    return '<div class="ps-words">' + (h ? "<h2>" + h.innerHTML + "</h2>" : "") +
      cards.map(function (c) { return "<p>" + $("p", c).innerHTML + "</p>"; }).join("") + "</div>";
  }
  function fact(key) {
    var c = $('.card[data-card="' + key + '"]');
    return "<p><b>" + $("h2", c).innerHTML + "</b> " + $("p", c).innerHTML + "</p>";
  }

  var BASKETS = [["taz", "#a9dcbf", "#7cc4a2"], ["skye", "#f6c1cf", "#ef97ae"], ["ninja", "#b6d9f1", "#86bde3"], ["wookie", "#fde29c", "#f4c25f"], ["zivi", "#d3c1f0", "#b29ae2"]];
  var SHOWS = $$(".tv .screen img").map(function (i) { return i.getAttribute("src"); });
  var snaps = $$(".snap");
  var front = $(".s-news .news"), last = $(".finale .news");
  $$("[data-art]", front).concat($$("[data-art]", last)).forEach(function (el) { el.remove(); });

  var main = document.createElement("main");
  main.className = "p-main ps";
  main.innerHTML =
    '<section class="ps-front"></section>' +

    '<section class="ps-part ps-rescued"><div class="ps-art"><div class="ps-hoop">' + PomArt.hoop() + '</div><div class="ps-five">' +
      ["taz", "skye", "wookie", "zivi", "ninja"].map(pup).join("") + "</div></div>" + words("rescued", "foster") + "</section>" +

    '<section class="ps-part ps-growing"><div class="ps-art"><div class="ps-cloud">' + PomArt.cloud() + '</div><div class="ps-baskets">' +
      BASKETS.map(function (b) {
        return '<div class="ps-basket"><div class="ps-peek"><img class="is-' + b[0] + '" src="' + PUPS + b[0] + '.webp" alt="" loading="lazy"></div>' + PomArt.basketFront(b[1], b[2]) + "</div>";
      }).join("") + "</div></div>" + words("growing", "growing2") + "</section>" +

    '<section class="ps-meet" aria-labelledby="ps-meet-title"><div class="ps-words"><h2 id="ps-meet-title">Meet the pups</h2></div>' +
      '<div class="ps-snaps" tabindex="0" role="group" aria-label="Photos of the five real pups"></div>' +
      '<div class="ps-turn"><button type="button" data-turn="-1" aria-label="Previous pup"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<span aria-live="polite"></span>' +
      '<button type="button" data-turn="1" aria-label="Next pup"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></section>' +

    '<section class="ps-part ps-up"><div class="ps-art"><div class="ps-balloon">' + PomArt.balloon() + "</div>" +
      '<div class="ps-c1">' + PomArt.cloud() + '</div><div class="ps-c2">' + PomArt.cloud() + "</div></div>" + words("voyage", "voyage2") + "</section>" +

    '<section class="ps-part ps-world"><div class="ps-planet" role="img" aria-label="The Pomverse, a world made of felt and yarn"><i></i></div>' +
      '<div class="ps-words ps-facts">' + fact("stat1") + fact("stat2") + "</div></section>" +

    '<section class="ps-part ps-tv"><div class="ps-art"><div class="ps-set"><div class="ps-screen"><img src="' + SHOWS[0] + '" alt="" loading="lazy"></div>' + PomArt.tv() + "</div>" +
      '<button type="button" class="p-btn is-quiet" id="ps-channel">Change the channel</button></div>' + words("tv") + "</section>" +

    '<section class="ps-part ps-homecoming"><div class="ps-art"><div class="ps-balloon">' + PomArt.balloon() + "</div>" + PomArt.hills() + '<div class="ps-five">' +
      ["zivi", "ninja", "taz", "skye", "wookie"].map(pup).join("") + "</div></div>" + words("home", "home2") + "</section>" +

    '<section class="ps-last"></section>';

  document.body.insertAdjacentHTML("afterbegin", PomArt.defs);
  document.body.appendChild(main);
  $(".ps-front").appendChild(front);
  $(".ps-last").appendChild(last);
  $("h1", front).removeAttribute("aria-hidden");
  // the desktop stage, its loader and its fixed bits are not needed any more
  $$("#smooth-wrapper, .loader, .chrome, body > .skip").forEach(function (el) { el.remove(); });
  document.body.classList.remove("is-loading");
  window.PomPhone.addChrome("story");

  /* ---------------- the pups' photos ---------------- */
  var row = $(".ps-snaps"), count = $(".ps-turn span"), turns = $$("[data-turn]");
  snaps.forEach(function (s) { row.appendChild(s); });
  var at = 0;
  var showAt = function (i) {
    at = i;
    count.textContent = $("h3", snaps[i]).firstChild.textContent + ", " + (i + 1) + " of " + snaps.length;
    turns[0].disabled = i === 0; turns[1].disabled = i === snaps.length - 1;
  };
  var step = function () { return snaps[1].offsetLeft - snaps[0].offsetLeft; };
  var turnTo = function (i) { row.scrollTo({ left: Math.max(0, Math.min(snaps.length - 1, i)) * step() }); };
  turns.forEach(function (b) { b.addEventListener("click", function () { turnTo(at + Number(b.dataset.turn)); }); });
  row.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); turnTo(at + (e.key === "ArrowRight" ? 1 : -1)); }
  });
  row.addEventListener("scroll", function () {
    var end = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
    var i = end ? snaps.length - 1 : Math.round(row.scrollLeft / step());
    if (i !== at) showAt(i);
  }, { passive: true });
  showAt(0);

  /* ---------------- the TV ---------------- */
  var show = 0, screen = $(".ps-screen img");
  $("#ps-channel").addEventListener("click", function () {
    show = (show + 1) % SHOWS.length;
    screen.src = SHOWS[show];
  });

  /* ---------------- pictures wake up as they come into view ---------------- */
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !("IntersectionObserver" in window)) return;
  main.classList.add("can-move"); // without this class everything is simply in place
  var io = new IntersectionObserver(function (seen) {
    seen.forEach(function (s) { s.target.classList.toggle("is-awake", s.isIntersecting); if (s.isIntersecting) s.target.classList.add("was-seen"); });
  }, { threshold: 0.25 });
  $$(".ps-art, .ps-planet", main).forEach(function (el) { io.observe(el); });
})();
