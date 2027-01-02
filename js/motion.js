/* Scroll motion. Everything here is decoration: without this file, or with
   "reduce motion" on, the page shows in its finished state.
   Each effect maps a stretch of scrolling to a progress value from 0 to 1. */
const Motion = (() => {
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = v => Math.min(1, Math.max(0, v));
  const ease = t => 1 - (1 - t) ** 3;
  const fx = [];
  let vh = innerHeight, width = 0, raf = 0;

  const top = el => { let y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y; };

  /* from/to: where the element's top sits in the window (1 = bottom edge, 0 = top edge).
     Pass a function to compute the scroll range directly. */
  function add(el, from, to, draw) { fx.push({ el, from, to, draw, now: null }); }

  function measure() {
    vh = innerHeight;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    for (const f of fx) {
      if (typeof f.from === "function") [f.a, f.b] = f.from();
      else { const y = top(f.el); f.a = y - vh * f.from; f.b = y - vh * f.to; }
      // Anything near the end of the page must still be able to finish
      if (f.b > max) { f.a -= f.b - max; f.b = max; }
    }
    run();
  }
  function frame() {
    raf = 0;
    let moving = false;
    for (const f of fx) {
      const goal = clamp((scrollY - f.a) / (f.b - f.a));
      if (goal === f.now) continue;
      let v = f.now === null ? goal : f.now + (goal - f.now) * .16;
      if (Math.abs(goal - v) < .002) v = goal; else moving = true;
      f.now = v;
      f.draw(v, f.el);
    }
    if (moving) run();
  }
  const run = () => { raf ||= requestAnimationFrame(frame); };

  /* Wraps each word in a span. Italic or orange pieces keep their own tag,
     even when they are only part of a word ("AI" in "AI-powered"). */
  function words(el) {
    const out = [];
    let word = null;
    for (const n of [...el.childNodes]) {
      for (const bit of n.textContent.split(/(\s+)/)) {
        if (!bit) continue;
        if (!bit.trim()) { word = null; continue; }
        if (!word) out.push(word = document.createElement("span"));
        if (n.nodeType === 1) { const c = n.cloneNode(false); c.textContent = bit; word.append(c); }
        else word.append(bit);
      }
    }
    el.replaceChildren(...out.flatMap((s, i) => i ? [" ", s] : [s]));
    return out;
  }

  /* Titles: each line starts condensed and stretches to full width as it rises */
  function stretch(h) {
    const parts = words(h);
    let lines = [];
    function split() {
      h.replaceChildren(...parts.flatMap((s, i) => i ? [" ", s] : [s]));
      const rows = []; let x = Infinity;
      for (const s of parts) { const l = s.getBoundingClientRect().left; if (l <= x) rows.push([]); rows.at(-1).push(s); x = l; }
      lines = rows.map(r => {
        const d = document.createElement("span"); d.className = "ln";
        r.forEach((s, i) => d.append(...(i ? [" ", s] : [s])));
        return d;
      });
      h.replaceChildren(...lines.flatMap((d, i) => i ? [" ", d] : [d]));
      f.now = null;
    }
    add(h, 1, .42, v => lines.forEach((d, i) => {
      const t = ease(clamp(v * (1 + lines.length * .18) - i * .18));
      d.style.fontStretch = Math.round(62 + 63 * t) + "%";
      d.style.transform = t < 1 ? `translateY(${(1 - t) * 70}%)` : "";
      d.style.opacity = clamp(t * 1.6);
    }));
    const f = fx.at(-1);
    f.split = split; split();
  }

  /* Summaries: words light up in reading order */
  function light(p) {
    const w = words(p);
    add(p, () => { const y = top(p); return [y - vh * .92, y + p.offsetHeight - vh * .68]; }, 0, v => {
      w.forEach((s, i) => { s.style.opacity = .35 + .65 * clamp(v * (w.length + 8) - i) ; });
    });
  }

  function init() {
    if (calm) return;
    document.documentElement.classList.add("fx");

    // Lander: lines slide apart and the photo grows while Works slides over it
    const home = document.getElementById("home");
    const pin = () => { home.style.top = Math.min(0, innerHeight - home.offsetHeight) + "px"; };
    pin(); addEventListener("resize", pin);
    const rows = $$("h1 .row1"), dir = [-7, 9, -4], photo = home.querySelector(".portrait img");
    add(home, () => [Math.max(0, home.offsetHeight - vh), home.offsetHeight], 0, v => {
      rows.forEach((r, i) => { r.style.transform = `translateX(${dir[i] * v}vw)`; });
      photo.style.scale = 1 + v * .16;
    });

    $$("h2, h3.t").forEach(stretch);
    $$(".text > p, .lead").forEach(light);

    // Project images, in two parts: the frame grows into place, and the
    // picture inside keeps zooming slowly for as long as it is on screen
    $$(".shot").forEach(s => {
      add(s, 1, .25, v => { s.style.transform = v < 1 ? `scale(${.84 + .16 * (1 - (1 - v) ** 2)})` : ""; });
      const img = s.classList.contains("empty") ? null : s.querySelector("img");
      if (img) add(s, () => { const y = top(s); return [y - vh, y + s.offsetHeight * .7]; }, 0, v => {
        img.style.transform = `scale(${1 + .15 * v})`;
      });
    });

    // The band of type moves sideways with the scroll
    const band = document.querySelector(".band p");
    add(band.parentNode, () => { const y = top(band.parentNode); return [y - vh, y + band.parentNode.offsetHeight]; }, 0, v => {
      band.style.transform = `translateX(${-v * (band.scrollWidth - innerWidth * .55)}px)`;
    });

    // About photo wipes up
    const ph = document.querySelector(".photo");
    add(ph, 1, .35, v => { ph.style.clipPath = v < 1 ? `inset(${100 * (1 - ease(v))}% 0 0 0)` : ""; });

    // Small elements rise once, in sequence
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => {
      e.target.style.transitionDelay = i * 70 + "ms";
      e.target.classList.add("in"); io.unobserve(e.target);
      setTimeout(() => { e.target.classList.remove("rise", "in"); e.target.style.transitionDelay = ""; }, 1100 + i * 70);
    }), { rootMargin: "0px 0px -6% 0px" });
    $$(".tile, .head p, .meta > *, .case, .lists h3, .lists li, .note, .ask > p:not(.status), .ask .btn, #form > *:not(.status)")
      .forEach(e => { e.classList.add("rise"); io.observe(e); });

    addEventListener("scroll", run, { passive: true });
    const ro = new ResizeObserver(() => {
      if (innerWidth !== width) { width = innerWidth; fx.forEach(f => f.split?.()); }
      measure();
    });
    ro.observe(document.body);
    // Line breaks depend on the real typefaces
    document.fonts?.ready.then(() => { fx.forEach(f => f.split?.()); measure(); });
  }
  return { init };
})();
