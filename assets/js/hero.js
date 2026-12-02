/* Hero canvas: an optical test card (grid + colour focus target) that starts
   bent and noisy, then locks into focus. The cursor adds local Gaussian-style
   noise; a reticle and the readout report its sigma. */
(function () {
  "use strict";
  var canvas = document.getElementById("hero-canvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var hero = canvas.parentElement;
  var readout = document.getElementById("readout");
  var sigma = 0, readState = "";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var W = 0, H = 0, dpr = 1, S = 36;
  var col = { grid: "13,19,33", blue: "#1a56ff", coral: "#ff5a3c" };
  var INTRO = 2400;               // ms for the image to come into focus
  var t0 = performance.now();
  var A = reduce ? 0 : 1;         // degradation level, 1 → 0
  var ripples = [];
  var ptr = { x: -9999, y: -9999, last: -1e9, inside: false, speed: 0 };
  var lens = 0;                   // local distortion strength under the cursor
  var running = false, visible = true, lastRipple = 0;

  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    col.grid = cs.getPropertyValue("--grid").trim() || col.grid;
    col.blue = cs.getPropertyValue("--blue").trim() || col.blue;
    col.coral = cs.getPropertyValue("--coral").trim() || col.coral;
    col.light = document.documentElement.getAttribute("data-mode") === "light";
  }

  function resize() {
    var r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    S = W < 600 ? 28 : 36;
    draw(performance.now());
  }

  // --- cheap smooth value noise -------------------------------------------
  function hash(x, y) { var h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); }
  function noise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    var a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1;
  }

  // --- displacement field ------------------------------------------------
  var out = [0, 0];
  function disp(x, y, t) {
    var dx = 0, dy = 0, s = t * 0.001;
    if (A > 0.001) {
      // bent plate: a crease running diagonally across the card
      var fx = 0.9, fy = -0.42, c = (x - W * 0.62) * fx + (y - H * 0.5) * fy;
      var k = Math.exp(-(c * c) / 9000) * 34 * A;
      dx += -fy * k; dy += fx * k;
      // murky water: slow waves plus fine noise
      dx += A * 14 * Math.sin(y * 0.018 + s * 1.6) + A * 9 * noise(x * 0.02 + s, y * 0.02);
      dy += A * 12 * Math.sin(x * 0.014 - s * 1.2) + A * 9 * noise(x * 0.02, y * 0.02 - s);
    }
    for (var i = 0; i < ripples.length; i++) {
      var r = ripples[i], ex = x - r.x, ey = y - r.y, d = Math.sqrt(ex * ex + ey * ey) + 0.001;
      var age = (t - r.t) * 0.001, front = age * 380;
      if (d > front + 40) continue;
      var w = r.a * Math.sin(d * 0.055 - age * 7) * Math.exp(-d / 150) * Math.exp(-age * 1.9);
      dx += (ex / d) * w; dy += (ey / d) * w;
    }
    if (lens > 0.01) {
      var lx = x - ptr.x, ly = y - ptr.y, ld = lx * lx + ly * ly;
      var g = Math.exp(-ld / 5200) * 16 * lens * (0.5 + sigma * 1.2);
      dx += lx * g * 0.02 + g * 0.5 * noise(x * 0.08 + s * 3, y * 0.08); dy += ly * g * 0.02 + g * 0.5 * noise(x * 0.08, y * 0.08 + s * 3);
    }
    out[0] = x + dx; out[1] = y + dy;
    return out;
  }

  function polyline(pts, t) {
    var p = disp(pts[0], pts[1], t);
    ctx.moveTo(p[0], p[1]);
    for (var i = 2; i < pts.length; i += 2) { p = disp(pts[i], pts[i + 1], t); ctx.lineTo(p[0], p[1]); }
  }

  function draw(t) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var g = col.grid, step = 12;
    if (A > 0.02 && "filter" in ctx) ctx.filter = "blur(" + (A * 2.6).toFixed(2) + "px)";

    // grid: minor then major lines
    var ox = (W % S) / 2, oy = (H % S) / 2;
    for (var pass = 0; pass < 2; pass++) {
      ctx.beginPath();
      ctx.lineWidth = pass ? 1.1 : 0.8;
      ctx.strokeStyle = "rgba(" + g + "," + (pass ? 0.13 : 0.065) + ")";
      for (var gx = ox, ix = 0; gx <= W; gx += S, ix++) {
        if ((ix % 4 === 0) !== !!pass) continue;
        var pts = []; for (var y = -step; y <= H + step; y += step) pts.push(gx, y);
        polyline(pts, t);
      }
      for (var gy = oy, iy = 0; gy <= H; gy += S, iy++) {
        if ((iy % 4 === 0) !== !!pass) continue;
        var pts2 = []; for (var x = -step; x <= W + step; x += step) pts2.push(x, gy);
        polyline(pts2, t);
      }
      ctx.stroke();
    }

    // focus target (Siemens star + rings)
    var narrow = W < 760;
    var cx = narrow ? W * 0.78 : W * 0.76, cy = narrow ? H * 0.24 : H * 0.48;
    var R = narrow ? Math.min(W * 0.3, 130) : Math.min(H * 0.3, W * 0.17, 230);
    var spokes = 36, a, j, p;
    if (ctx.createConicGradient) {
      var cg = ctx.createConicGradient(-Math.PI / 2, cx, cy);
      cg.addColorStop(0, "#4f7dff"); cg.addColorStop(0.25, "#22c3e6"); cg.addColorStop(0.5, "#8b6cff");
      cg.addColorStop(0.75, col.coral); cg.addColorStop(1, "#4f7dff");
      ctx.fillStyle = cg;
    } else ctx.fillStyle = col.blue;
    ctx.globalAlpha = (col.light ? 0.34 : 0.42) * (narrow ? 0.6 : 1);
    ctx.beginPath();
    for (var sp = 0; sp < spokes; sp += 2) {
      var a0 = (sp / spokes) * Math.PI * 2, a1 = ((sp + 1) / spokes) * Math.PI * 2;
      p = disp(cx + Math.cos(a0) * R * 0.06, cy + Math.sin(a0) * R * 0.06, t); ctx.moveTo(p[0], p[1]);
      for (j = 0; j <= 4; j++) { a = a0 + (a1 - a0) * (j / 4); p = disp(cx + Math.cos(a) * R, cy + Math.sin(a) * R, t); ctx.lineTo(p[0], p[1]); }
      ctx.closePath();
    }
    ctx.fill();
    ctx.globalAlpha = col.light ? 0.4 : 0.5;
    ctx.lineWidth = 1;
    ctx.strokeStyle = col.blue;
    ctx.beginPath();
    [0.36, 0.7, 1, 1.14].forEach(function (f) {
      var seg = 72, pts = [];
      for (j = 0; j <= seg; j++) { a = (j / seg) * Math.PI * 2; pts.push(cx + Math.cos(a) * R * f, cy + Math.sin(a) * R * f); }
      polyline(pts, t);
    });
    ctx.stroke();
    // crosshair in coral
    ctx.strokeStyle = col.coral; ctx.globalAlpha = narrow ? 0.45 : 0.75; ctx.lineWidth = 1.4;
    ctx.beginPath();
    polyline([cx - R * 1.32, cy, cx - R * 1.18, cy], t); polyline([cx + R * 1.18, cy, cx + R * 1.32, cy], t);
    polyline([cx, cy - R * 1.32, cx, cy - R * 1.18], t); polyline([cx, cy + R * 1.18, cx, cy + R * 1.32], t);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.filter = "none";

    // sensor noise speckle while degraded
    if (A > 0.02) {
      var n = Math.floor((W * H) / 1800 * A);
      ctx.fillStyle = "rgba(" + g + "," + (0.35 * A).toFixed(3) + ")";
      for (var k = 0; k < n; k++) ctx.fillRect(Math.random() * W, Math.random() * H, 1.4, 1.4);
    }

    // detection reticle around the cursor, reporting the local noise level
    if (lens > 0.03) {
      var b = 40, L = 11, rx = ptr.x, ry = ptr.y;
      ctx.globalAlpha = Math.min(1, lens * 1.4);
      ctx.strokeStyle = col.blue; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(rx - b, ry - b + L); ctx.lineTo(rx - b, ry - b); ctx.lineTo(rx - b + L, ry - b);
      ctx.moveTo(rx + b - L, ry - b); ctx.lineTo(rx + b, ry - b); ctx.lineTo(rx + b, ry - b + L);
      ctx.moveTo(rx + b, ry + b - L); ctx.lineTo(rx + b, ry + b); ctx.lineTo(rx + b - L, ry + b);
      ctx.moveTo(rx - b + L, ry + b); ctx.lineTo(rx - b, ry + b); ctx.lineTo(rx - b, ry + b - L);
      ctx.stroke();
      ctx.fillStyle = col.coral;
      ctx.fillRect(rx - 2, ry - 2, 4, 4);
      ctx.font = "500 11px 'JetBrains Mono', ui-monospace, monospace";
      var label = "gaussian · σ " + sigma.toFixed(2);
      var tw = ctx.measureText(label).width, lx = rx - b, ly = ry + b + 16;
      if (lx + tw > W - 8) lx = W - 8 - tw;
      if (ly > H - 8) ly = ry - b - 8;
      ctx.fillStyle = col.light ? "rgba(255,255,255,.85)" : "rgba(7,10,16,.8)";
      ctx.fillRect(lx - 5, ly - 11, tw + 10, 16);
      ctx.fillStyle = col.blue;
      ctx.fillText(label, lx, ly);
      ctx.globalAlpha = 1;
    }

  }


  function frame(now) {
    running = false;
    if (!visible || document.hidden) return;
    var e = Math.min(1, (now - t0) / INTRO);
    A = reduce ? 0 : Math.pow(1 - e, 3);
    // cursor lens fades in while moving, out when still
    var target = ptr.inside && now - ptr.last < 900 ? 1 : 0;
    lens += (target - lens) * 0.12;
    var sTarget = target ? Math.min(0.92, 0.12 + ptr.speed * 0.35) : 0;
    sigma += (sTarget - sigma) * 0.1;
    if (readout) {
      var st = A > 0.001 ? "intro" : lens > 0.25 ? "local" : "clear";
      var txt = st === "intro" ? "input <b>degraded</b> · noise σ " + (A * 0.84).toFixed(2)
              : st === "local" ? "local noise <b>detected</b> · σ " + sigma.toFixed(2)
              : "input <b>clear</b> · noise σ 0.00";
      if (txt !== readState) { readState = txt; readout.innerHTML = txt; readout.className = st === "clear" ? "readout ok" : "readout"; }
    }
    ripples = ripples.filter(function (r) { return now - r.t < 2600; });
    draw(now);
    if (A > 0.001 || ripples.length || lens > 0.01 || sigma > 0.005 || target) kick();
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(frame); } }

  // --- events ---------------------------------------------------------------
  if (!reduce) {
    hero.addEventListener("pointermove", function (ev) {
      var r = canvas.getBoundingClientRect();
      var nx = ev.clientX - r.left, ny = ev.clientY - r.top, now = performance.now();
      if (ptr.inside) { var dt = Math.max(8, now - ptr.last), sp = Math.hypot(nx - ptr.x, ny - ptr.y) / dt; ptr.speed = ptr.speed * 0.7 + sp * 0.3; }
      ptr.x = nx; ptr.y = ny; ptr.inside = true; ptr.last = now;
      if (ev.pointerType === "mouse" && now - lastRipple > 140) { ripples.push({ x: ptr.x, y: ptr.y, t: now, a: 5 }); lastRipple = now; if (ripples.length > 8) ripples.shift(); }
      kick();
    }, { passive: true });
    hero.addEventListener("pointerdown", function (ev) {
      var r = canvas.getBoundingClientRect();
      ripples.push({ x: ev.clientX - r.left, y: ev.clientY - r.top, t: performance.now(), a: 12 });
      kick();
    }, { passive: true });
    hero.addEventListener("pointerleave", function () { ptr.inside = false; kick(); });
  }

  if ("IntersectionObserver" in window) {
    var heroIO = new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) kick(); });
    heroIO.observe(hero);
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) kick(); });
  var themeMO = new MutationObserver(function () { readColors(); draw(performance.now()); });
  themeMO.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });
  if ("ResizeObserver" in window) { var heroRO = new ResizeObserver(resize); heroRO.observe(canvas); }
  else window.addEventListener("resize", resize);

  readColors();
  resize();
  if (reduce) { draw(0); if (readout) { readout.className = "readout ok"; readout.innerHTML = "input <b>clear</b> · noise σ 0.00"; } }
  else { t0 = performance.now(); kick(); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { draw(performance.now()); });
})();
