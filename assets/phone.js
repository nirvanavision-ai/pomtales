/*
  The phone version of the home, episode and season pages, plus the top bar and
  the bottom menu that every phone page shares (Our story uses them too).
  Content comes from data.js. Styling is in phone.css.

  Filler never shows here: an episode or season whose text still says
  [PLACEHOLDER], and any link that is empty or "#", is left out.
*/
(function () {
  if (!window.POM_PHONE) return;

  var D = window.POM || { site: { socials: [] }, episodes: [], seasons: [] };
  var page = document.body.dataset.page || (document.body.classList.contains("app") ? "home" : "");
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var isFiller = function (x) { return /\[PLACEHOLDER\]/.test((x.description || "") + (x.blurb || "")); };
  var isLink = function (url) { return !!url && url !== "#"; };
  var episodes = D.episodes.filter(function (e) { return !isFiller(e); });
  var seasons = D.seasons.filter(function (s) { return !isFiller(s); });

  /* The words here match the polaroids in intro.html: change both. */
  var PUPS = [
    { id: "taz", name: "Taz", role: "The kind heart", say: "Breathe with Taz!", line: "Taz always notices how his friends are feeling, and he helps everyone take a slow, deep breath." },
    { id: "wookie", name: "Wookie", role: "The little thinker", say: "Count with Wookie!", line: "The smallest pup, and the cleverest at finding toys, puzzles and hidden snacks." },
    { id: "skye", name: "Skye", role: "The dreamer", say: "Dream with Skye!", line: "Gentle and soft-spoken, Skye loves bedtime stories, starry skies and cuddles." },
    { id: "ninja", name: "Ninja", role: "The explorer", say: "Jump with Ninja!", line: "First to sniff out every new place, and always ready for an adventure." },
    { id: "zivi", name: "Zivi", role: "The mover", say: "Stretch with Zivi!", line: "Zivi loves playtime, wiggles and big stretches, and makes moving feel like a party." }
  ];

  /* ---------- top bar and bottom menu ---------- */
  var ICON = {
    episodes: '<path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17V7A1.5 1.5 0 0 1 4 5.5z"/><path class="fill" d="M10 9.2v5.6l4.8-2.8z"/>',
    pups: '<ellipse class="fill" cx="12" cy="15.5" rx="4.6" ry="3.9"/><circle class="fill" cx="5.6" cy="11" r="1.9"/><circle class="fill" cx="9.5" cy="7" r="2"/><circle class="fill" cx="14.5" cy="7" r="2"/><circle class="fill" cx="18.4" cy="11" r="1.9"/>',
    story: '<path d="M12 7c-2-1.6-4.7-2.2-8.5-2.2v12.7c3.8 0 6.5.6 8.5 2.2 2-1.6 4.7-2.2 8.5-2.2V4.8C16.7 4.8 14 5.4 12 7zM12 7v12.7"/>',
    hello: '<path d="M3 6h18v12.5H3z"/><path d="m3.5 6.8 8.5 6.7 8.5-6.7"/>'
  };
  var HOME = page === "home" ? "" : "./"; // on the home page itself these only scroll
  var MENU = [
    ["episodes", "Episodes", HOME + "#episodes"], ["pups", "The pups", HOME + "#pups"],
    ["story", "Our story", "intro.html"], ["hello", "Say hello", HOME + "#hello"]
  ];
  function addChrome(current, backTo) {
    var top = document.createElement("header");
    top.className = "p-top";
    top.innerHTML = (backTo ? '<a class="p-back" href="' + backTo.href + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>' + backTo.label + "</a>" : "") +
      '<a class="p-home" href="./"><img src="assets/intro/img/badge-twins.webp" alt="" width="40" height="40">Pom Tales</a>';
    var nav = document.createElement("nav");
    nav.className = "p-nav";
    nav.setAttribute("aria-label", "Main menu");
    nav.innerHTML = MENU.map(function (m) {
      return '<a href="' + m[2] + '" data-menu="' + m[0] + '"' + (m[0] === current ? ' aria-current="page"' : "") + '><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' + ICON[m[0]] + "</svg><span>" + m[1] + "</span></a>";
    }).join("");
    document.body.insertBefore(top, document.body.firstChild);
    document.body.appendChild(nav);
    var theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.content = "#fbf8f2";
    return nav;
  }
  window.PomPhone = { addChrome: addChrome };
  if (!page) return; // Our story builds its own page in intro-phone.js

  /* ---------- pieces ---------- */
  // The #id repeats the ?id so the right episode opens even where a query is dropped.
  var href = function (e) { var id = encodeURIComponent(e.id); return "episode.html?id=" + id + "#" + id; };
  var cover = function (e) {
    if (e.thumb) return e.thumb;
    return e.youtube ? "https://i.ytimg.com/vi/" + encodeURIComponent(e.youtube) + "/hqdefault.jpg" : "assets/intro/img/hero-render.webp";
  };
  var length = function (runtime) {
    var m = /^(\d+):(\d\d)$/.exec(runtime || "");
    if (!m) return runtime || "";
    return m[2] === "00" ? m[1] + (m[1] === "1" ? " minute" : " minutes") : m[1] + " min " + Number(m[2]) + " sec";
  };
  function card(e, big) {
    return '<li class="p-card' + (big ? " is-big" : "") + '"><a href="' + href(e) + '">' +
      '<img src="' + esc(cover(e)) + '" alt="" width="1400" height="813"' + (big ? "" : ' loading="lazy"') + ">" +
      "<h3>" + esc(e.title) + "</h3>" + (big ? "<p>" + esc(e.logline) + "</p>" : "") +
      (e.youtube ? "" : "<small>Coming soon</small>") + "</a></li>";
  }
  function list(items, bigFirst) {
    return '<ul class="p-cards">' + items.map(function (e, i) { return card(e, bigFirst && i === 0); }).join("") + "</ul>";
  }
  function footer() { return '<footer class="p-foot">© ' + new Date().getFullYear() + " Pom Tales</footer>"; }
  function hello() {
    var socials = D.site.socials.filter(function (s) { return isLink(s.url); });
    var press = isLink(D.site.pressKit) ? '<li><a href="' + esc(D.site.pressKit) + '">Press kit</a></li>' : "";
    return '<section class="p-hello" id="hello"><h2>Say hello</h2><p>For questions, partnerships or a kind word about the pups, write to us.</p>' +
      '<a class="p-mail" href="mailto:' + esc(D.site.email) + '">' + esc(D.site.email) + "</a>" +
      (socials.length || press ? '<ul class="p-links">' + socials.map(function (s) {
        return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a></li>";
      }).join("") + press + "</ul>" : "") + footer() + "</section>";
  }
  function mount(html) {
    var main = document.createElement("main");
    main.className = "p-main"; main.innerHTML = html;
    document.body.insertBefore(main, document.body.firstChild);
    return main;
  }

  /* ---------- home ---------- */
  function home() {
    var out = episodes.filter(function (e) { return e.youtube; });
    var first = out[0];
    var main = mount(
      '<section class="p-hero"><img src="assets/intro/img/hero-render.webp" alt="Pom Tales: a world to feel, explore and grow. Puppies in a soft felt meadow at sunrise." width="1600" height="900" fetchpriority="high">' +
        '<div class="p-hero-words"><h1>Gentle puppy stories for big little feelings</h1><p class="p-actions">' +
        (first ? '<a class="p-btn" href="' + href(first) + '">Watch ' + esc(first.title) + "</a>" : '<a class="p-btn" href="#pups">Meet the pups</a>') +
        '<a class="p-btn is-quiet" href="intro.html">Read our story</a></p></div></section>' +

      '<section class="p-episodes" id="episodes"><h2>Episodes</h2>' +
        "<p>Little songs to breathe, wiggle, count and rest along with." + (episodes.length ? "" : " The first ones are on their way.") + "</p>" +
        (episodes.length ? list(first ? [first].concat(episodes.filter(function (e) { return e !== first; })) : episodes, true) : "") + "</section>" +

      '<section class="p-pups" id="pups"><h2>Meet the pups</h2><p>Five real rescue siblings. Tap a pup to say hi.</p>' +
        '<div class="p-line" role="group" aria-label="The five pups">' + PUPS.map(function (p, i) {
          return '<button type="button" data-pup="' + i + '" aria-pressed="' + (i === 0) + '"><img src="assets/intro/pups/' + p.id + '.webp" alt="" width="490" height="1000"><span>' + p.name + "</span></button>";
        }).join("") + "</div>" +
        '<div class="p-hill"><div class="p-pup" id="pup-card" aria-live="polite"></div></div></section>' +

      '<section class="p-story"><img src="assets/intro/img/news-pups.webp" alt="Four of the real pups, Taz, Wookie, Skye and Ninja, sitting in a row" width="1080" height="909" loading="lazy">' +
        "<h2>Rescued together, loved forever</h2><p>The pups are real brothers and sisters. They were found together, fostered together and adopted by five best friends.</p>" +
        '<a class="p-btn" href="intro.html">Read our story</a></section>' +
      hello());

    var pupCard = main.querySelector("#pup-card");
    var buttons = [].slice.call(main.querySelectorAll("[data-pup]"));
    var meet = function (i) {
      var p = PUPS[i];
      buttons.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === i)); });
      pupCard.innerHTML = '<img src="assets/intro/img/real-' + p.id + '.webp" alt="The real ' + p.name + '" width="640" height="640">' +
        "<div><h3>" + p.name + "</h3><p class=\"p-role\">" + p.role + "</p></div><p>" + p.line + " <strong>" + p.say + "</strong></p>";
    };
    buttons.forEach(function (b, i) { b.addEventListener("click", function () { meet(i); }); });
    meet(0);

    /* the menu shows where you are on the page */
    var nav = addChrome("");
    var OLD = { guide: "episodes", seasons: "episodes", more: "hello" }; // views of the desktop page
    var go = function () {
      var id = location.hash.slice(1); id = OLD[id] || id;
      var el = id && document.getElementById(id);
      if (el) el.scrollIntoView();
    };
    if (location.hash) go();
    window.addEventListener("hashchange", go);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (seen) {
        seen.forEach(function (s) {
          var item = nav.querySelector('[data-menu="' + s.target.id + '"]');
          if (s.isIntersecting) item.setAttribute("aria-current", "true"); else item.removeAttribute("aria-current");
        });
      }, { rootMargin: "-45% 0px -54% 0px" });
      ["episodes", "pups", "hello"].forEach(function (id) { io.observe(document.getElementById(id)); });
    }
  }

  /* ---------- one episode ---------- */
  var EPISODES = { href: "./#episodes", label: "Episodes" };
  function missing(what) {
    var any = episodes.length > 0;
    mount('<section class="p-missing"><img src="assets/intro/pups/ninja.webp" alt="" width="496" height="1000"><h1>' + what + "</h1><p>Ninja has sniffed everywhere. " +
      (any ? "Have a look at the others in the meantime." : "The first ones are on their way.") + "</p>" +
      '<a class="p-btn" href="./#' + (any ? "episodes" : "pups") + '">' + (any ? "See the episodes" : "Meet the pups") + "</a></section>");
  }
  function episode() {
    var id = new URLSearchParams(location.search).get("id") || location.hash.slice(1);
    var e = episodes.filter(function (x) { return x.id === id; })[0];
    if (!e) missing("This episode isn't ready yet");
    else {
      document.title = e.title + " | Pom Tales";
      var at = episodes.indexOf(e);
      var next = episodes.slice(at + 1).concat(episodes.slice(0, at)).slice(0, 6);
      var picture = '<img src="' + esc(cover(e)) + '" alt="" width="1400" height="813">';
      var main = mount('<article class="p-episode"><div class="p-player">' +
          (e.youtube ? '<button type="button" aria-label="Play ' + esc(e.title) + '">' + picture + '<span class="p-play"><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></button>' : picture) +
        "</div><h1>" + esc(e.title) + '</h1><p class="p-role">' + [e.youtube ? "" : "Coming soon", length(e.runtime)].filter(Boolean).join(", ") + "</p>" +
        '<p class="p-lead">' + esc(e.logline) + "</p><p>" + esc(e.description) + "</p>" +
        ((e.tags || []).length ? '<h2>In this episode</h2><ul class="p-tags">' + e.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "") +
        "</article>" + (next.length ? '<section class="p-episodes"><h2>More episodes</h2>' + list(next) + "</section>" : "") + hello());
      var play = main.querySelector(".p-player button");
      if (play) play.addEventListener("click", function () {
        // The YouTube player only loads once someone asks for it.
        var box = play.parentNode;
        box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(e.youtube) + '?rel=0&autoplay=1&playsinline=1" title="' + esc(e.title) + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>';
        box.firstChild.focus();
      });
    }
    addChrome("episodes", EPISODES);
    window.addEventListener("hashchange", function () { location.reload(); });
  }

  /* ---------- one season ---------- */
  function season() {
    var n = Number(new URLSearchParams(location.search).get("s")) || (seasons[0] || {}).number;
    var s = seasons.filter(function (x) { return x.number === n; })[0];
    if (!s) missing("This season isn't ready yet");
    else {
      document.title = s.title + " | Pom Tales";
      mount('<section class="p-episodes is-page"><h1>' + esc(s.title) + '</h1><p class="p-lead">' + esc(s.blurb) + "</p>" +
        list(episodes.filter(function (e) { return e.season === n; }), true) + "</section>" + hello());
    }
    addChrome("episodes", EPISODES);
  }

  if (page === "home") home(); else if (page === "episode") episode(); else if (page === "season") season();
})();
