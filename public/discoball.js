/* Teman backdrop: one giant, slowly turning disco ball sits behind every page.
   Pastel mirror tiles, soft grout lines, a few twinkles. It never takes clicks. */
(function () {
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cv = document.createElement("canvas");
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none";
  document.body.insertBefore(cv, document.body.firstChild);
  var ctx = cv.getContext("2d");

  var PALETTE = ["#E4D6F7", "#FBD5E3", "#E2F5BC", "#FFE0C7", "#D3EBF1", "#FFF0BD"].map(function (h) {
    return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  });
  var LAT = 14, LON = 30, TILT = 0.34, ALPHA = 0.5;
  var L = (function () { var v = [-0.42, 0.55, 0.72], n = Math.hypot(v[0], v[1], v[2]); return [v[0] / n, v[1] / n, v[2] / n]; })();
  var W = 0, H = 0, dpr = 1, cx = 0, cy = 0, R = 0;

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = Math.max(W, H) * 0.62; cx = W * 0.5; cy = H * 0.46;
  }
  var hash = function (i, j) { var h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h); };

  function point(lat, lon, rot) {
    var cl = Math.cos(lat), x = cl * Math.sin(lon + rot), y = Math.sin(lat), z = cl * Math.cos(lon + rot);
    var ct = Math.cos(TILT), st = Math.sin(TILT);
    return [x, y * ct - z * st, y * st + z * ct];
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    var rot = calm ? 0.6 : t * 0.00007;
    for (var i = 0; i < LAT; i++) {
      var la0 = -Math.PI / 2 + (i / LAT) * Math.PI, la1 = -Math.PI / 2 + ((i + 1) / LAT) * Math.PI;
      for (var j = 0; j < LON; j++) {
        var lo0 = (j / LON) * Math.PI * 2, lo1 = ((j + 1) / LON) * Math.PI * 2;
        var c = point((la0 + la1) / 2, (lo0 + lo1) / 2, rot);
        if (c[2] < 0.04) continue;
        var p = [point(la0, lo0, rot), point(la0, lo1, rot), point(la1, lo1, rot), point(la1, lo0, rot)];
        var diff = Math.max(0, c[0] * L[0] + c[1] * L[1] + c[2] * L[2]);
        var base = PALETTE[Math.floor(hash(i, j) * PALETTE.length)];
        var k = 0.82 + diff * 0.3, edge = 1 - Math.pow(1 - c[2], 2) * 0.18;
        ctx.fillStyle = "rgba(" + Math.min(255, base[0] * k * edge | 0) + "," + Math.min(255, base[1] * k * edge | 0) + "," + Math.min(255, base[2] * k * edge | 0) + "," + ALPHA + ")";
        ctx.beginPath();
        for (var q = 0; q < 4; q++) { var X = cx + p[q][0] * R, Y = cy - p[q][1] * R; q ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(23,21,28,.09)"; ctx.lineWidth = 1; ctx.stroke();
        if (!calm && Math.sin(t * 0.0021 + hash(j, i) * 40) > 0.985 && diff > 0.15) {
          var X0 = cx + c[0] * R, Y0 = cy - c[1] * R, s = 10 + hash(i, j) * 10;
          ctx.fillStyle = "rgba(255,255,255,.95)";
          ctx.beginPath(); ctx.moveTo(X0, Y0 - s); ctx.lineTo(X0 + s * .22, Y0 - s * .22); ctx.lineTo(X0 + s, Y0); ctx.lineTo(X0 + s * .22, Y0 + s * .22);
          ctx.lineTo(X0, Y0 + s); ctx.lineTo(X0 - s * .22, Y0 + s * .22); ctx.lineTo(X0 - s, Y0); ctx.lineTo(X0 - s * .22, Y0 - s * .22); ctx.closePath(); ctx.fill();
        }
      }
    }
    var g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, 0, cx - R * 0.35, cy - R * 0.4, R * 0.5);
    g.addColorStop(0, "rgba(255,255,255,.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
  }

  var raf = 0;
  function tick(t) { draw(t); raf = requestAnimationFrame(tick); }
  function start() { if (calm) { draw(0); return; } if (!raf) raf = requestAnimationFrame(tick); }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  addEventListener("resize", function () { size(); if (calm) draw(0); });
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  size(); start();
})();
