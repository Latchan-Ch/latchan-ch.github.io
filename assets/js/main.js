/* Shared page behaviour + renders content from data.js on the pages that use it. */
(function () {
  "use strict";
  var D = window.SITE;
  var root = document.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  /* ---------- theme (dark is the default) ---------- */
  var toggle = $("theme-toggle"), metaTheme = $("theme-color");
  function applyTheme(t) {
    root.setAttribute("data-mode", t);
    var dark = t === "dark";
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    if (metaTheme) metaTheme.setAttribute("content", dark ? "#070a10" : "#ffffff");
  }
  applyTheme(root.getAttribute("data-mode") === "light" ? "light" : "dark");
  // Remember the choice on every page until it is changed again.
  // window.name is a fallback for browsers or frames that block storage.
  toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-mode") === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("lc-theme", next); } catch (e) {}
    try { sessionStorage.setItem("lc-theme", next); } catch (e) {}
    try { window.name = (String(window.name || "").replace(/lc-theme:(light|dark)/, "") + " lc-theme:" + next).trim(); } catch (e) {}
  });

  /* ---------- nav ---------- */
  var nav = document.querySelector(".nav"), menuBtn = $("menu-btn"), links = $("nav-links");
  function closeMenu() { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.setAttribute("aria-label", "Open menu"); }
  menuBtn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && links.classList.contains("open")) { closeMenu(); menuBtn.focus(); } });

  /* ---------- footer year ---------- */
  var yr = $("yr"); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- publications ---------- */
  var list = $("pub-list");
  if (D && list) {
    var TYPES = [
      { key: "all", label: "All" },
      { key: "conference", label: "Conference", group: "Conference papers" },
      { key: "journal", label: "Journal", group: "Journal paper under review" },
      { key: "preprint", label: "Preprint", group: "Preprints" }
    ];
    var type = "all";
    var EXT = '<svg class="ext" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 5 11"/></svg>';
    var authorsHTML = function (arr) {
      return arr.map(function (a) {
        var m = a.match(/^(.*?)([*†]+)?$/), name = m[1].trim(), marks = m[2] || "";
        return (name === D.me ? "<strong>" + esc(name) + "</strong>" : esc(name)) + (marks ? "<sup>" + esc(marks) + "</sup>" : "");
      }).join(", ");
    };
    var badgeClass = function (b) {
      var k = b.toLowerCase();
      return k.indexOf("oral") > -1 ? "b-oral" : k.indexOf("core") > -1 ? "b-core" : k.indexOf("review") > -1 ? "b-review" : k.indexOf("preprint") > -1 ? "b-preprint" : "";
    };
    var pubHTML = function (p, i) {
      var title = p.link ? '<a href="' + esc(p.link) + '">' + esc(p.title) + EXT + "</a>" : esc(p.title);
      return '<li class="pub enter" style="--i:' + i + '">' +
        '<div class="pub-venue">' + esc(p.venueShort) + "<span>" + (p.year ? esc(p.year) : "") + "</span></div>" +
        "<div>" +
        '<h3 class="pub-title">' + title + "</h3>" +
        '<p class="pub-authors">' + authorsHTML(p.authors) + "</p>" +
        '<p class="pub-meta">' + esc(p.venue) + (p.year ? ", " + esc(p.year) : "") + "</p>" +
        (p.badges.length ? '<div class="badges">' + p.badges.map(function (b) { return '<span class="badge ' + badgeClass(b) + '">' + esc(b) + "</span>"; }).join("") + "</div>" : "") +
        "</div></li>";
    };
    var renderChips = function () {
      $("f-type").innerHTML = TYPES.map(function (t) {
        var n = D.publications.filter(function (p) { return t.key === "all" || p.type === t.key; }).length;
        return '<button type="button" class="chip" data-v="' + t.key + '" aria-pressed="' + (type === t.key) + '">' + esc(t.label) + ' <span class="n">' + n + "</span></button>";
      }).join("");
    };
    var listHTML = function () {
      var i = 0, shown = 0;
      var html = TYPES.slice(1).map(function (t) {
        if (type !== "all" && type !== t.key) return "";
        var items = D.publications.filter(function (p) { return p.type === t.key; });
        if (!items.length) return "";
        shown += items.length;
        return '<div class="pub-group"><h2>' + esc(t.group) + '</h2><ol class="pubs">' + items.map(function (p) { return pubHTML(p, i++); }).join("") + "</ol></div>";
      }).join("");
      $("pub-status").textContent = "Showing " + shown + " of " + D.publications.length + " papers";
      return html;
    };
    var timer = null;
    var render = function (animate) {
      renderChips();
      if (!animate || reduce) { list.innerHTML = listHTML(); return; }
      list.classList.add("leaving");
      clearTimeout(timer);
      timer = setTimeout(function () { list.innerHTML = listHTML(); list.classList.remove("leaving"); }, 160);
    };
    $("f-type").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b || b.dataset.v === type) return;
      type = b.dataset.v;
      render(true);
      var again = document.querySelector('.chip[data-v="' + type + '"]'); if (again) again.focus();
    });
    render(false);

    // structured data for the papers
    try {
      var ld = { "@context": "https://schema.org", "@graph": D.publications.filter(function (p) { return p.type !== "journal"; }).map(function (p) {
        var o = { "@type": "ScholarlyArticle", "headline": p.title.slice(0, 110), "name": p.title,
          "author": p.authors.map(function (a) { var n = a.replace(/[*†]+$/, "").trim(); return n === D.me ? { "@id": "https://latchan-ch.github.io/#person" } : { "@type": "Person", "name": n }; }),
          "isPartOf": { "@type": "PublicationEvent", "name": p.venue } };
        if (p.year) o.datePublished = String(p.year);
        if (p.link) { o.url = p.link; o.sameAs = p.link; }
        return o;
      }) };
      var s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
    } catch (e) {}
  }

  /* ---------- CV page ---------- */
  if (D && $("tl-list")) {
    $("tl-list").innerHTML = D.experience.map(function (x) {
      var ppl = x.people.map(function (k) { var p = D.people[k]; return p ? '<a href="' + esc(p.url) + '">' + esc(p.name) + "</a>" : ""; }).filter(Boolean);
      return '<li class="tl-item reveal">' +
        '<div class="tl-when">' + esc(x.when) + '<span class="tl-where">' + esc(x.where) + "</span>" +
        '<span class="tl-kind ' + (x.kind === "Industry" ? "k-industry" : "") + '">' + esc(x.kind) + "</span></div>" +
        "<div>" +
        '<h3 class="tl-org">' + esc(x.org) + "</h3>" +
        '<p class="tl-role">' + esc(x.role) + "</p>" +
        (ppl.length ? '<p class="tl-people">' + esc(x.withLabel) + ": " + (ppl.length === 2 ? ppl.join(" and ") : ppl.join(", ")) + "</p>" : "") +
        '<ul class="tl-points">' + x.points.map(function (pt) { return "<li>" + esc(pt) + "</li>"; }).join("") + "</ul>" +
        "</div></li>";
    }).join("");
    var rows = function (items, t, d, y) {
      return items.map(function (it) { return "<li><b>" + esc(it[t]) + "</b>" + (it[d] ? '<span class="d">' + esc(it[d]) + "</span>" : "") + '<span class="y">' + esc(it[y]) + "</span></li>"; }).join("");
    };
    $("honors-list").innerHTML = rows(D.honors, "title", "detail", "year");
    $("service-list").innerHTML = rows(D.service, "title", "detail", "year");
    $("edu-list").innerHTML = D.education.map(function (e) { return { t: e.school, d: e.degree + (e.note ? ". " + e.note : ""), y: e.when }; })
      .map(function (e) { return "<li><b>" + esc(e.t) + '</b><span class="d">' + esc(e.d) + '</span><span class="y">' + esc(e.y) + "</span></li>"; }).join("");
  }

  /* ---------- reveal on scroll ---------- */
  [".themes", ".tl-list", ".two-col"].forEach(function (sel) {
    var p = document.querySelector(sel); if (!p) return;
    each(p.children, function (c, i) { c.style.setProperty("--i", i % 4); });
  });
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    each(reveals, function (el) { el.classList.add("in"); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); revealIO.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    each(reveals, function (el) { revealIO.observe(el); });
  }

  /* ---------- nav border + timeline that draws itself ---------- */
  var tl = $("timeline"), fill = $("tl-fill"), items = document.querySelectorAll(".tl-item"), ticking = false;
  function onScroll() {
    ticking = false;
    nav.classList.toggle("scrolled", window.scrollY > 8);
    if (!tl) return;
    var vh = window.innerHeight, r = tl.getBoundingClientRect();
    var prog = reduce ? 1 : Math.max(0, Math.min(1, (vh * 0.7 - r.top) / r.height));
    fill.style.transform = "scaleY(" + prog.toFixed(4) + ")";
    var line = r.top + r.height * prog;
    each(items, function (it) { it.classList.toggle("lit", reduce || it.getBoundingClientRect().top + 30 <= line); });
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
