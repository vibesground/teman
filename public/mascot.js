/* Teman mascots: a little cat and a little dog take turns dancing as the cursor.
   Mouse and trackpad only. Touch screens keep their normal behaviour. */
(function () {
  if (!window.matchMedia) return;
  var touch = !matchMedia("(pointer: fine)").matches; /* phones and tablets: a buddy in the corner that hops to wherever you tap */
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var INK = "#17151C", PINK = "#FF6FB5", CREAM = "#FFF8EC";
  var S = 'stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';

  var CAT =
    '<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">' +
    '<g class="tail"><path d="M43 52 C58 52 60 36 52 31" fill="none" ' + S + '/></g>' +
    '<ellipse cx="32" cy="48" rx="12" ry="10" fill="' + CREAM + '" ' + S + '/>' +
    '<g class="armL"><ellipse cx="18" cy="44" rx="4" ry="7" fill="' + CREAM + '" ' + S + '/></g>' +
    '<g class="armR"><ellipse cx="46" cy="44" rx="4" ry="7" fill="' + CREAM + '" ' + S + '/></g>' +
    '<ellipse cx="26" cy="58" rx="5" ry="3" fill="' + CREAM + '" ' + S + '/><ellipse cx="38" cy="58" rx="5" ry="3" fill="' + CREAM + '" ' + S + '/>' +
    '<path d="M18 22 L19 6 L31 15 Z" fill="' + CREAM + '" ' + S + '/><path d="M46 22 L45 6 L33 15 Z" fill="' + CREAM + '" ' + S + '/>' +
    '<path d="M21 17 L21.6 10.5 L26.5 14.5 Z" fill="' + PINK + '"/><path d="M43 17 L42.4 10.5 L37.5 14.5 Z" fill="' + PINK + '"/>' +
    '<circle cx="32" cy="28" r="15" fill="' + CREAM + '" ' + S + '/>' +
    '<path d="M23 28 q3 -4.5 6 0 M35 28 q3 -4.5 6 0" fill="none" ' + S + '/>' +
    '<circle cx="22" cy="33" r="2.6" fill="' + PINK + '" opacity=".7"/><circle cx="42" cy="33" r="2.6" fill="' + PINK + '" opacity=".7"/>' +
    '<path d="M30 32 h4 l-2 2.4 Z" fill="' + PINK + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<path d="M32 34.4 v1.4 M28.5 36.4 q1.8 1.6 3.5 -.6 q1.7 2.2 3.5 .6" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
    '</svg>';

  var DOG =
    '<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">' +
    '<g class="tail"><path d="M43 52 C54 54 58 42 54 36" fill="none" ' + S + '/></g>' +
    '<ellipse cx="32" cy="48" rx="12" ry="10" fill="#EDBE8E" ' + S + '/>' +
    '<g class="armL"><ellipse cx="18" cy="44" rx="4" ry="7" fill="#EDBE8E" ' + S + '/></g>' +
    '<g class="armR"><ellipse cx="46" cy="44" rx="4" ry="7" fill="#EDBE8E" ' + S + '/></g>' +
    '<ellipse cx="26" cy="58" rx="5" ry="3" fill="#EDBE8E" ' + S + '/><ellipse cx="38" cy="58" rx="5" ry="3" fill="#EDBE8E" ' + S + '/>' +
    '<g class="earL"><path d="M20 14 C9 14 8 32 15 36 C21 32 22 22 20 14 Z" fill="#B9783F" ' + S + '/></g>' +
    '<g class="earR"><path d="M44 14 C55 14 56 32 49 36 C43 32 42 22 44 14 Z" fill="#B9783F" ' + S + '/></g>' +
    '<circle cx="32" cy="28" r="15" fill="#EDBE8E" ' + S + '/>' +
    '<ellipse cx="32" cy="34" rx="8" ry="6" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2" />' +
    '<path d="M23 25 q3 -4.5 6 0 M35 25 q3 -4.5 6 0" fill="none" ' + S + '/>' +
    '<ellipse cx="32" cy="31.4" rx="3.4" ry="2.5" fill="' + INK + '"/>' +
    '<path d="M32 33.5 v2.5 M28.6 36 q3.4 3.4 6.8 0" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M30 37.6 q2 5 4 0 Z" fill="' + PINK + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
    '</svg>';

  var css =
    "html.mascot-on,html.mascot-on *{cursor:none!important}" +
    "#teman-mascot{position:fixed;left:0;top:0;width:56px;height:56px;z-index:2147483000;pointer-events:none;opacity:0;transition:opacity .2s;will-change:transform}" +
    "#teman-mascot.show{opacity:1}" +
    "#teman-mascot .pop{width:100%;height:100%;transform-origin:50% 90%}" +
    "#teman-mascot .pop.swap{animation:tm-pop .45s ease-out}" +
    "#teman-mascot .dance{width:100%;height:100%;transform-origin:50% 100%;animation:tm-bob .64s ease-in-out infinite alternate}" +
    "#teman-mascot.hot .dance{animation-duration:.32s}#teman-mascot.hot{filter:drop-shadow(0 0 6px rgba(212,250,94,.9))}" +
    "#teman-mascot svg{overflow:visible;display:block}" +
    "#teman-mascot .tail{transform-origin:43px 52px;animation:tm-tail .32s ease-in-out infinite alternate}" +
    "#teman-mascot .armL{transform-origin:18px 38px;animation:tm-arm .64s ease-in-out infinite alternate}" +
    "#teman-mascot .armR{transform-origin:46px 38px;animation:tm-arm .64s ease-in-out infinite alternate-reverse}" +
    "#teman-mascot .earL{transform-origin:20px 14px;animation:tm-ear .64s ease-in-out infinite alternate}" +
    "#teman-mascot .earR{transform-origin:44px 14px;animation:tm-ear .64s ease-in-out infinite alternate-reverse}" +
    "@keyframes tm-bob{0%{transform:translateY(0) rotate(-7deg)}100%{transform:translateY(-6px) rotate(7deg)}}" +
    "@keyframes tm-tail{0%{transform:rotate(-14deg)}100%{transform:rotate(16deg)}}" +
    "@keyframes tm-arm{0%{transform:rotate(-30deg)}100%{transform:rotate(30deg)}}" +
    "@keyframes tm-ear{0%{transform:rotate(-6deg)}100%{transform:rotate(6deg)}}" +
    "@keyframes tm-pop{0%{transform:scale(.4) rotate(-20deg)}60%{transform:scale(1.2) rotate(8deg)}100%{transform:scale(1) rotate(0)}}" +
    "@media (prefers-reduced-motion: reduce){#teman-mascot .dance,#teman-mascot .tail,#teman-mascot .armL,#teman-mascot .armR,#teman-mascot .earL,#teman-mascot .earR,#teman-mascot .pop.swap{animation:none!important}}";

  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var el = document.createElement("div"); el.id = "teman-mascot"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<div class="pop"><div class="dance"></div></div>';
  document.body.appendChild(el);
  var pop = el.querySelector(".pop"), dance = el.querySelector(".dance");

  var kinds = [CAT, DOG], which = Math.floor(Math.random() * 2);
  function paint(animate) {
    dance.innerHTML = kinds[which];
    if (animate && !calm) { pop.classList.remove("swap"); void pop.offsetWidth; pop.classList.add("swap"); }
  }
  paint(false);
  /* cat and dog take turns, but only when someone clicks or taps something */
  document.addEventListener("click", function () { which = 1 - which; paint(true); }, true);

  var home = function () { return { x: innerWidth - 40, y: innerHeight - 40 }; };
  var tx = -100, ty = -100, x = tx, y = ty, seen = false, raf = 0, back = 0;
  function loop() {
    x += (tx - x) * (calm ? 1 : 0.35); y += (ty - y) * (calm ? 1 : 0.35);
    el.style.transform = "translate3d(" + (x - 28).toFixed(1) + "px," + (y - 24).toFixed(1) + "px,0)";
    raf = (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) ? requestAnimationFrame(loop) : 0;
  }
  function move(e) {
    tx = e.clientX; ty = e.clientY;
    if (!seen) { seen = true; x = tx; y = ty; el.classList.add("show"); document.documentElement.classList.add("mascot-on"); }
    var hot = e.target && e.target.closest && e.target.closest("a,button,[role=button],input,select,summary,label");
    el.classList.toggle("hot", !!hot);
    if (!raf) raf = requestAnimationFrame(loop);
  }
  if (touch) {
    var h = home(); tx = x = h.x; ty = y = h.y; seen = true; el.classList.add("show"); loop();
    addEventListener("pointerdown", function (e) {
      tx = e.clientX; ty = e.clientY; el.classList.add("hot"); if (!raf) raf = requestAnimationFrame(loop);
      clearTimeout(back);
      back = setTimeout(function () { var g = home(); tx = g.x; ty = g.y; el.classList.remove("hot"); if (!raf) raf = requestAnimationFrame(loop); }, 1400);
    }, { passive: true });
    addEventListener("resize", function () { var g = home(); if (!back) { tx = g.x; ty = g.y; if (!raf) raf = requestAnimationFrame(loop); } });
    return;
  }
  addEventListener("pointermove", function (e) { if (e.pointerType === "mouse" || e.pointerType === "pen") move(e); }, { passive: true });
  document.addEventListener("mouseleave", function () { el.classList.remove("show"); });
  document.addEventListener("mouseenter", function () { if (seen) el.classList.add("show"); });
})();
