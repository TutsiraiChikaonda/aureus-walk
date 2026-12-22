// Motion: the morphing window on the home page, video playback, reveals, the menu marker.
(() => {
const calm = matchMedia("(prefers-reduced-motion: reduce)"), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (t) => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const phone = () => innerWidth < 700 || innerWidth < innerHeight * .9;

/* ---------- video: play only what is on screen ---------- */
let paused = false, refresh = () => {}; const vis = new Set();
const src = (v) => { if (!v.src) v.src = `clips/${v.dataset.clip}${innerWidth * Math.min(devicePixelRatio, 2) < 1100 ? "-m" : ""}.mp4`; };
const play = (v, on) => { if (on && !paused && !calm.matches) { src(v); if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); };
const vio = new IntersectionObserver((es) => es.forEach((e) => { e.isIntersecting ? vis.add(e.target) : vis.delete(e.target); play(e.target, e.isIntersecting); }), { rootMargin: "120px" });
document.addEventListener("click", (e) => { if (!e.target.closest("[data-pause]")) return; paused = !paused; document.querySelectorAll("[data-pause]").forEach((b) => { b.textContent = paused ? "Play video" : "Pause video"; b.title = b.textContent; b.setAttribute("aria-pressed", paused); }); vis.forEach((v) => play(v, true)); refresh(); last = -1; });

/* ---------- the morphing window ---------- */
const journey = document.getElementById("journey"), stage = document.getElementById("stage"), win = document.getElementById("win"), pitch = document.getElementById("pitch"), chaps = document.getElementById("chaps"), rail = document.getElementById("rail");
// clip, heading, sentence, point the picture is framed around
const GO = { dig: "Under the feed", wash: "Trommel &amp; yard", catch: "Sluice pans", tub: "Pump house" };
const CH = [["air"], ["dig", "Dig", "An excavator drops gravel onto bars that keep the big rocks out."], ["wash", "Wash", "Water and gravel turn in a long drum. Fine material falls through."], ["catch", "Catch", "The slurry runs over green mats. Gold is heavy, so it stays behind."], ["tub", "Concentrate", "A spinning tub catches the finest traces the mats miss."], ["gold", "Gold", "What is left in the pan is what all this work is for."]], N = CH.length - 1;
win.innerHTML = CH.map(([c]) => `<div class="lay l-${c}"><video data-clip="${c}" poster="clips/${c}.webp" muted loop playsinline preload="none" aria-hidden="true"></video></div>`).join("") + '<div class="veil"></div>';
chaps.innerHTML = CH.slice(1).map(([c, h, p]) => `<article class="ch ch-${c}"><h2><span><i>${h}</i></span></h2><p>${p}</p><button class="see" data-walk="${GO[c] ? "stop:" + GO[c] : "free"}">${GO[c] ? "See it in 3D" : "Start the 3D walk"}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg></button></article>`).join("");
rail.innerHTML = CH.slice(1).map(([, h], i) => `<button data-stop="${i + 1}"><i></i>${h}</button>`).join("") + '<button data-stop="end" class="end">Skip</button>';
const lays = [...win.querySelectorAll(".lay")], vids = lays.map((l) => l.firstChild), arts = [...chaps.children], stops = [...rail.querySelectorAll("[data-stop]:not(.end)")];
let W = 1, H = 1, FOCUS = [], cur = null, last = -1;
function size() { W = stage.clientWidth; H = stage.clientHeight; last = -1;
  FOCUS = phone() ? [[.5, .2, 1.12], [.62, .5, 1], [.46, .5, 1], [.5, .5, 1], [.3, 1, 1], [.4, .5, 1]] : [[0, .3, 1.2], [.5, .5, 1], [0, .4, 1.18], [.5, .5, 1], [0, 1, 1.3], [0, .5, 1.45]]; }
// every chapter opens as its own small shape, then stretches until it fills the page
const TURN = Array.from({ length: 72 }, (_, i) => i / 72 * Math.PI * 2);
const poly = (n, rot, a) => Math.cos(Math.PI / n) / Math.cos(((a - rot) % (2 * Math.PI / n) + 2 * Math.PI / n) % (2 * Math.PI / n) - Math.PI / n);
const SHAPES = [null, (a) => poly(3, Math.PI / 2, a) * 1.35, () => 1, (a) => Math.min(1.7 / Math.max(.001, Math.abs(Math.cos(a))), .5 / Math.max(.001, Math.abs(Math.sin(a)))), () => 1, (a) => 1 + .09 * Math.sin(a * 3 + 1) + .07 * Math.sin(a * 5)];
function opening(n, t, W, H, x, y, k) { const u = Math.min(W, H), pop = clamp(t / .42), grow = ease(clamp((t - .3) / .7)), R = u * .23 * (1 - (1 - pop) ** 3), cx = W * (phone() ? .5 : .7) * (1 - grow) + W / 2 * grow, cy = H * (phone() ? .36 : .46) * (1 - grow) + H / 2 * grow, spin = (1 - pop) * .5;
  return "polygon(" + TURN.map((a) => { const r = R * SHAPES[n](a - spin), c = Math.cos(a), s = Math.sin(a), e = Math.min(W / 2 / Math.max(.0001, Math.abs(c)), H / 2 / Math.max(.0001, Math.abs(s))) * 1.004, q = r + (e - r) * grow; return `${((cx + c * q - x) / k).toFixed(1)}px ${((cy + s * q - y) / k).toFixed(1)}px`; }).join(",") + ")"; }
function draw(s) {
  const i = Math.min(N - 1, Math.floor(s)), f = s - i, m = clamp((f - .2) / .66), w = clamp((f - .2) / .66), r = [0, 0, W, H];
  lays.forEach((l, j) => { const on = j === i || (j === i + 1 && w > 0); l.style.visibility = on ? "visible" : "hidden"; if (on) { const [fx, fy, z] = FOCUS[j], k = Math.max(r[2] / 1600, r[3] / 900) * z * (j === i ? 1 + m * .14 : 1.18 - ease(w) * .18), x = (r[2] - 1600 * k) * fx, y = (r[3] - 900 * k) * fy; l.style.transform = `translate(${x}px,${y}px) scale(${k})`; l.style.clipPath = j === i || w >= 1 ? "none" : opening(j, w, W, H, x, y, k); } play(vids[j], onStage && (j === i ? w < 1 : j === i + 1 && f > .1)); });
  const h = clamp((.3 - s) / .12), g = clamp((s - N + .22) / .2); pitch.style.setProperty("--h", h); pitch.style.visibility = h ? "visible" : "hidden";
  arts.forEach((e, j) => { const d = s - (j + 1), k = d < 0 ? clamp((d + .3) / .24) : j === N - 1 ? 1 : clamp(1 - (d - .2) / .18); e.style.visibility = k ? "visible" : "hidden"; e.style.setProperty("--k", ease(k)); e.style.setProperty("--d", d < 0 ? 1 : -1); });
  const now = Math.round(s); stops.forEach((b, j) => { b.firstChild.style.transform = `scaleX(${clamp(s - j)})`; j + 1 === now ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"); });
  stage.classList.toggle("begun", s > .3);
}
let onStage = true; new IntersectionObserver((es) => { onStage = es[0].isIntersecting; if (!onStage) vids.forEach((v) => v.pause()); last = -1; }).observe(stage);
const span = () => journey.offsetHeight - H, topOf = () => journey.getBoundingClientRect().top + scrollY;
document.addEventListener("click", (e) => { const b = e.target.closest("[data-stop]"); if (!b) return; const n = b.dataset.stop; scrollTo({ top: n === "end" ? topOf() + journey.offsetHeight - 70 : topOf() + span() * (+n / N), behavior: calm.matches ? "instant" : "smooth" }); });

/* ---------- frame loop ---------- */
let grow = [], drift = [], was = 0, lastTop = null, lastY = -1;
function tick(now = 0) { requestAnimationFrame(tick); const pull = 1 - Math.exp(-Math.min(100, now - was) / 95); was = now;
  if (!journey.hidden && !calm.matches && onStage) { const t = clamp((scrollY - topOf()) / Math.max(1, span())) * N; cur = cur === null || Math.abs(t - cur) > 1.6 ? t : cur + (t - cur) * pull; if (Math.abs(t - cur) < .0005) cur = t; if (cur !== last) draw(last = cur); }
  const h = document.querySelector(".hero .shot"), top = scrollY < 60 && document.body.classList.contains("full"); if (top !== lastTop) document.body.classList.toggle("atop", lastTop = top);
  if (h && !calm.matches && scrollY !== lastY && scrollY < innerHeight) { lastY = scrollY; const q = ease(clamp(scrollY / (h.offsetHeight * .75))), g = Math.min(72, Math.max(20, innerWidth * .03)); h.style.clipPath = `inset(${q * 12}px ${q * g}px 0 round ${q * 40}px)`; h.firstChild.style.transform = `translateY(${scrollY * .18}px) scale(${1.02 + q * .05})`; }
  for (const e of grow) { const r = e.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) e.style.setProperty("--e", ease(clamp((innerHeight - r.top) / (innerHeight * .8)))); }
  if (!calm.matches) for (const e of drift) { const r = e.parentNode.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) e.style.transform = `translateY(${((r.top + r.height / 2) / innerHeight - .5) * -7}%) scale(1.15)`; } }

/* ---------- the summary: one panel that changes picture and shape ---------- */
function summary() { const box = document.querySelector(".brief"); if (!box) return; const rows = [...box.querySelectorAll(".brow")], pane = box.querySelector(".pane"), ls = [...pane.children]; let at = -1, inView = false;
  const pick = (n) => { if (n === at) return; ls.forEach((l, j) => { l.classList.toggle("on", j === n); l.classList.toggle("was", j === at); play(l.firstChild, j === n && inView); }); at = n; rows.forEach((r, j) => r.classList.toggle("on", j === n)); pane.dataset.shape = rows[n].dataset.shape; };
  rows.forEach((r, n) => { r.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && pick(n)); r.addEventListener("focus", () => pick(n)); });
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && pick(rows.indexOf(e.target))), { rootMargin: "-46% 0px -46% 0px" }); rows.forEach((r) => io.observe(r)); pick(0);
  refresh = () => ls.forEach((l, j) => play(l.firstChild, j === at && inView)); new IntersectionObserver((es) => { inView = es[0].isIntersecting; refresh(); }).observe(pane); }

/* ---------- reveals ---------- */
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); e.target.classList.remove("pre"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .12 });
function count(e) { const to = +e.dataset.n, t0 = performance.now(); const step = (t) => { const k = clamp((t - t0) / 1100); e.textContent = "$" + Math.round(to * (1 - (1 - k) ** 4)).toLocaleString("en-US"); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
function mark() { const a = document.querySelector("#nav [aria-current]"), m = document.getElementById("mark"); if (!a || innerWidth <= 960) { m.style.opacity = 0; return; } m.style.cssText = `opacity:1;width:${a.offsetWidth}px;transform:translateX(${a.offsetLeft}px)`; }
function scan() { const v = document.getElementById("view"); vis.clear(); vio.disconnect(); v.querySelectorAll("video[data-clip]").forEach((e) => { if (!e.closest(".pane")) vio.observe(e); });
  grow = [...v.querySelectorAll(".grow")]; drift = [...v.querySelectorAll(".drift")]; cur = null; last = -1; lastY = -1; refresh = () => {}; size(); mark(); summary();
  if (calm.matches) return;
  v.querySelectorAll("h1,h2:not(.card h2)").forEach((h) => { if (h.querySelector(".wd") || h.children.length) return; h.innerHTML = h.textContent.split(" ").map((w, i) => `<span class="wd" style="--i:${Math.min(i, 9)}"><i>${w}</i></span>`).join(" "); });
  v.querySelectorAll("h1,h2,.lead,.ladder,.road,.packs,.gal,.brow,.calc,.up").forEach((e) => { [...e.children].forEach((c, i) => c.style.setProperty("--i", i)); const r = e.getBoundingClientRect(); if (r.bottom < 0) return; e.classList.add("pre"); seen.observe(e); });
  const n = v.querySelector("[data-n]"); if (n) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); count(n); } }).observe(n); }
addEventListener("resize", () => { size(); mark(); }); document.fonts.ready.then(mark);
window.MOTION = { scan }; scan(); tick(); document.documentElement.classList.add("ready");
})();
