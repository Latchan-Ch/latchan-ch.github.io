/* Pixel buddy: an original 18×18 camera-eyed robot that waves, blinks and
   wiggles its antenna every few seconds. Drawn as SVG rects (no image files). */
(function () {
  "use strict";
  var svg = document.getElementById("buddy");
  if (!svg) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // o outline · b body · l highlight · g lens ring · w lens glass · c coral · m metal
  var BASE = [
    "........c.........",
    ".......ccc........",
    "........o.........",
    "........o.........",
    "....oooooooooo....",
    "...obbbbbbbbbbo...",
    "...olbbggggbbbo...",
    "...olbgwwwwgbbo...",
    "...obbgwccwgbbo...",
    "...obbgwccwgbbo...",
    "...obbbggggbbbo...",
    "...obbbboobbbbo...",
    "....oooooooooo....",
    "......ommmmo......",
    "....oobbbbbboo....",
    "...oo.obbbbo.oo...",
    "......obbbbo......",
    ".....oo....oo....."
  ];
  var COLORS = { o: "var(--buddy-line)", b: "#4f7dff", l: "#9fbcff", g: "#c9d3e6", w: "#f4f7ff", c: "#ff6a4d", m: "#8a97ad" };

  function clone(rows) { return rows.map(function (r) { return r.split(""); }); }
  function set(f, list) { list.forEach(function (p) { f[p[1]][p[0]] = p[2]; }); return f; }

  // right arm raised, two hand positions
  function wave(which) {
    var f = clone(BASE);
    f[14] = "....oobbbbbbo.....".split("");
    f[15] = "...oo.obbbbo......".split("");
    if (which === 1) set(f, [[14, 13, "o"], [15, 12, "o"], [15, 11, "o"], [15, 10, "o"], [16, 10, "o"], [16, 9, "o"]]);
    else set(f, [[14, 13, "o"], [15, 12, "o"], [16, 11, "o"], [16, 10, "o"], [17, 10, "o"], [17, 9, "o"]]);
    return f;
  }
  function blink(f) {
    [7, 8, 9].forEach(function (y) { for (var x = 7; x <= 10; x++) f[y][x] = y === 8 ? "o" : "b"; });
    return f;
  }
  function antenna(f, side) {
    f[0] = "..................".split(""); f[1] = "..................".split("");
    var x = side ? 10 : 6;            // tip leans left or right
    f[0][x] = "c"; f[1][x - 1] = "c"; f[1][x] = "c"; f[1][x + 1] = "c";
    f[2][8] = "."; f[2][side ? 9 : 7] = "o";
    return f;
  }

  function render(f) {
    var out = "";
    for (var y = 0; y < 18; y++) {
      var row = f[y], x = 0;
      while (x < 18) {
        var ch = row[x];
        if (ch === "." || !COLORS[ch]) { x++; continue; }
        var run = 1; while (x + run < 18 && row[x + run] === ch) run++;
        out += '<rect x="' + x + '" y="' + y + '" width="' + run + '" height="1" fill="' + COLORS[ch] + '"/>';
        x += run;
      }
    }
    svg.innerHTML = out;
  }

  var base = clone(BASE);
  render(base);
  if (reduce) return;

  var timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function play(seq, step, done) {
    seq.forEach(function (f, i) { later(function () { render(f); }, i * step); });
    later(function () { render(clone(BASE)); if (done) done(); }, seq.length * step);
  }
  function cycle() {
    var r = Math.random();
    if (r < 0.5) play([wave(1), wave(2), wave(1), wave(2), wave(1), wave(2)], 170);
    else if (r < 0.8) play([antenna(clone(BASE), 0), antenna(clone(BASE), 1), antenna(clone(BASE), 0), antenna(clone(BASE), 1)], 160);
    else play([blink(clone(BASE)), clone(BASE), blink(clone(BASE))], 130);
    later(cycle, 2600 + Math.random() * 2200);
  }
  // first wave right after the hero comes into focus
  later(function () { play([wave(1), wave(2), wave(1), wave(2), wave(1), wave(2)], 170, function () { later(cycle, 2400); }); }, 2700);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { timers.forEach(clearTimeout); timers = []; render(clone(BASE)); }
    else later(cycle, 800);
  });
})();
