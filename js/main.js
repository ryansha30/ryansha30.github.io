{
const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Projects ---------- */
$("projects").innerHTML = PROJECTS.map(p => {
  const c = COMPANIES[p.company];
  return `<article class="job" id="${p.id}">
    <h3 class="t">${p.title.replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/~(.+?)~/g, '<span class="hot">$1</span>').replace(/\^(.+?)\^/g, '<span class="cool">$1</span>')}</h3>
      ${p.image
        ? `<div class="shot${p.color ? " color" : ""}${p.fade ? " " + p.fade : ""}"><img src="${p.image}" alt="" loading="lazy" style="object-position:${p.imagePosition};transform-origin:${p.imagePosition}"></div>`
        : `<div class="shot empty"><img src="${c.logo}" alt="">Project image to come</div>`}
    <div class="info">
      <div class="meta"><img src="${c.logo}" alt=""><b>${c.name}</b><span>${p.date}</span>${p.jobTitle ? `<span>${p.jobTitle}</span>` : ""}</div>
      <div class="text"><p>${p.summary}</p>
      ${p.role ? `<button class="btn case" data-case="${p.id}">Case study</button>` : ""}
      </div>
    </div></article>`;
}).join("");
$("subnav").innerHTML = PROJECTS.map(p => `<a href="#${p.id}">${p.nav}</a>`).join("");

/* ---------- Menu: the highlight follows the scroll ---------- */
const links = [...document.querySelectorAll("#nav a")];
const subs = [...$("subnav").children];
const sections = links.map(a => $(a.dataset.s));
const jobs = PROJECTS.map(p => $(p.id));
const WORKS = sections.findIndex(s => s.id === "works"), LAST = sections.length - 1;
const stacked = matchMedia("(max-width:900px)");
let active = -1, job = -1, lock = 0;

function movePill() {
  const a = links[active]; if (!a) return;
  $("pill").style.width = a.offsetWidth + "px";
  $("pill").style.transform = `translateX(${a.offsetLeft}px)`;
  $("sub").style.setProperty("--subx", !stacked.matches ? links[WORKS].getBoundingClientRect().left - 12 + "px" : "6px");
}
function setSection(i) {
  if (i === active) return;
  active = i;
  links.forEach((a, n) => n === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  const works = i === WORKS, nav = $("nav"), a = links[i];
  nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: calm.matches ? "auto" : "smooth" });
  $("sub").classList.toggle("on", works);
  $("sub").inert = !works;
  movePill();
}
function setJob(i) {
  if (i === job) return;
  job = i;
  subs.forEach((a, n) => { a.classList.toggle("on", n === i); n === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
  $("prev").disabled = i <= 0;
  $("next").disabled = i >= subs.length - 1;
  const a = subs[i], box = $("subnav");
  box.scrollTo({ left: a.offsetLeft - box.offsetLeft - (box.clientWidth - a.offsetWidth) / 2, behavior: calm.matches ? "auto" : "smooth" });
}
function spy() {
  if (lock) return fab();
  const line = innerHeight * .4;
  const last = list => list.reduce((r, el, i) => el.getBoundingClientRect().top <= line ? i : r, 0);
  const end = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  setSection(end ? sections.length - 1 : last(sections));
  setJob(last(jobs));
  // The line under the active project shows how far through it you are
  const r = jobs[job].getBoundingClientRect();
  $("subnav").style.setProperty("--p", Math.min(1, Math.max(0, (line - r.top) / r.height)));
  fab();
}
function fab() {
  $("fab").classList.toggle("on", scrollY > innerHeight * .7 && active !== LAST && !chatOpen);
  $("fab").inert = !$("fab").classList.contains("on");
}
/* A click sends the highlight straight to its target; the spy waits until the page settles. */
function hold() { clearTimeout(lock); lock = setTimeout(() => { lock = 0; spy(); }, 160); }
function goTo(id) {
  const s = sections.findIndex(e => e.id === id), j = jobs.findIndex(e => e.id === id);
  setSection(j >= 0 ? WORKS : s);
  if (j >= 0) setJob(j); else if (s === WORKS) setJob(0);
  hold();
  if (id === "home") scrollTo({ top: 0 }); else $(id).scrollIntoView();
}
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  e.preventDefault();
  const id = a.hash.slice(1);
  if (a.classList.contains("go") && innerWidth <= 760) setChat(false);
  goTo(id);
});
$("prev").onclick = () => job > 0 && goTo(jobs[job - 1].id);
$("next").onclick = () => job < jobs.length - 1 && goTo(jobs[job + 1].id);
let tick = 0;
addEventListener("scroll", () => {
  if (lock) hold();
  tick ||= requestAnimationFrame(() => { tick = 0; spy(); });
}, { passive: true });
addEventListener("resize", () => { movePill(); spy(); });
document.fonts?.ready.then(movePill);

/* ---------- Chat ---------- */
let chatOpen = false, msgs = [], busy = 0, opener = null;
const HELLO = { who: "ai", text: "Hi, I’m Shaun’s AI assistant. Ask me about Shaun’s experience, projects or approach to product and AI." };

function setChat(open) {
  chatOpen = open;
  $("chat").classList.toggle("on", open);
  $("chat").inert = !open;
  spy();
  if (open) setTimeout(() => $("c-in").focus({ preventScroll: true }), 80);
  else (opener && !opener.inert ? opener : links[Math.max(active, 0)]).focus({ preventScroll: true });
}
function bubble(m) {
  const d = document.createElement("div");
  d.className = "msg" + (m.who === "me" ? " me" : "");
  d.textContent = m.text;
  $("log").append(d);
  return d;
}
function addLink(d, m) {
  if (!m.go) return;
  const a = document.createElement("a");
  a.className = "go"; a.href = "#" + (m.project || m.section); a.textContent = m.go;
  d.append(a);
}
const toEnd = () => { $("log").scrollTop = $("log").scrollHeight; };
function chips() {
  const asked = msgs.map(m => m.text);
  $("chips").replaceChildren(...(busy ? [] : TOPICS.filter(t => !asked.includes(t.chip)).slice(0, 3)).map(t => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = t.chip; b.onclick = () => ask(t.chip);
    return b;
  }));
}
function drawChat() {
  $("log").replaceChildren();
  [HELLO, ...msgs].forEach(m => addLink(bubble(m), m));
  chips(); toEnd();
}
const ready = () => { $("send").disabled = !!busy || !$("c-in").value.trim(); };
async function ask(q) {
  if (busy) return;
  const run = busy = Date.now();
  msgs.push({ who: "me", text: q }); bubble(msgs.at(-1));
  chips(); ready();
  const wait = bubble({ who: "ai", text: "" });
  wait.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
  $("live").textContent = "Assistant is replying";
  toEnd();
  let r;
  try { r = await askAssistant(q, msgs); }
  catch { r = { text: "Something went wrong and I couldn’t answer. Please try again." }; }
  if (busy !== run) return;
  const m = { who: "ai", text: r.text, go: r.go, project: r.project, section: r.section };
  msgs.push(m);
  wait.textContent = "";
  if (!calm.matches) for (const w of m.text.split(/(?<= )/)) {
    wait.append(w); toEnd();
    await new Promise(f => setTimeout(f, 26));
    if (busy !== run) return;
  }
  wait.textContent = m.text; addLink(wait, m);
  $("live").textContent = m.text;
  busy = 0; chips(); ready(); toEnd();
}
document.querySelectorAll("[data-chat]").forEach(b => b.onclick = () => { opener = b; setChat(true); });
$("close").onclick = () => setChat(false);
$("reset").onclick = () => { busy = 0; msgs = []; drawChat(); ready(); $("c-in").focus(); };
addEventListener("keydown", e => { if (e.key === "Escape" && chatOpen) setChat(false); });
$("c-in").oninput = ready;
$("c-in").onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("compose").requestSubmit(); } };
$("compose").onsubmit = e => {
  e.preventDefault();
  const q = $("c-in").value.trim();
  if (!q || busy) return;
  $("c-in").value = ""; ask(q);
};

/* ---------- Case study panel ---------- */
const panel = $("case");
let caseId = null, closing = 0;
const paras = v => [].concat(v).map(t => `<p>${t}</p>`).join("");
const plain = t => t.replace(/[*~^]/g, "");

const hours = m => [Math.floor(m / 60) + " hr", m % 60 ? m % 60 + " min" : ""].join(" ").trim();
const key = (cls, name, v) => `<li><i class="${cls}"></i>${name}${v ? ` <b>${v}</b>` : ""}</li>`;

/* A 12-hour dial with one tick per hour. Each wedge is drawn to scale. */
function clock(m) {
  const ticks = Array.from({ length: 12 }, (_, i) =>
    `<line x1="120" y1="${i % 3 ? 17 : 14}" x2="120" y2="27" stroke-width="${i % 3 ? 1.5 : 3}" transform="rotate(${i * 30} 120 120)"/>`).join("");
  const wedge = (cls, v) => `<circle class="wedge ${cls}" cx="120" cy="120" r="43" pathLength="720" stroke-dasharray="${v} 720" transform="rotate(-90 120 120)" style="--from:${m.before}"/>`;
  const edge = v => `<line class="edge" x1="120" y1="120" x2="120" y2="34" transform="rotate(${v / 2} 120 120)"/>`;
  return `<svg class="dial" viewBox="0 0 240 240" role="img" aria-label="Clock: ${hours(m.before)} before, ${hours(m.after)} with the tool">
    <circle class="face" cx="120" cy="120" r="110"/><g class="ticks">${ticks}</g>
    ${wedge("was", m.before)}${wedge("now", m.after)}${edge(0)}${edge(m.after)}<circle class="hub" cx="120" cy="120" r="5"/></svg>
    <ul class="key">${key("was", "Before", hours(m.before))}${key("now", "With the tool", hours(m.after))}</ul>`;
}
/* A target. Each circle fills the given percent of the target's area, so a smaller one is closer to center. */
function target(m) {
  const R = 110, was = R * Math.sqrt(m.before / 100), now = R * Math.sqrt(m.after / 100);
  return `<svg class="dial" viewBox="0 0 240 240" role="img" aria-label="Target: a large circle before and a smaller one, closer to the center, with the tool. Smaller means more accurate.">
    <circle class="face" cx="120" cy="120" r="${R}"/>
    <g class="rings"><circle cx="120" cy="120" r="90"/><circle cx="120" cy="120" r="70"/></g>
    <circle class="was" cx="120" cy="120" r="${was}"/><circle class="now shrink" cx="120" cy="120" r="${now}" style="--from:${was / now}"/>
    <g class="ticks"><path d="M120 10v18M120 212v18M10 120h18M212 120h18" stroke-width="2"/></g>
    <circle class="hub" cx="120" cy="120" r="6"/></svg>
    <ul class="key">${key("was", "Before")}${key("now", "With the tool")}</ul>`;
}
/* 100 dots per side, one for each percent */
function dots(m) {
  const grid = (cls, name, v) => `<div><p><b>${v}%</b> ${name}</p><svg viewBox="0 0 200 200" role="img" aria-label="${name}: ${v} of 100 harms prevented">${
    Array.from({ length: 100 }, (_, i) => `<circle class="${i < v ? cls : "miss"}" cx="${i % 10 * 20 + 10}" cy="${Math.floor(i / 10) * 20 + 10}" r="${i < v ? 7.5 : 6.75}" style="--i:${i}"/>`).join("")}</svg></div>`;
  return `<div class="dots100">${grid("was", "before", m.before)}${grid("now", "with the framework", m.after)}</div>
    <ul class="key row"><li><i class="was"></i><i class="now"></i>Prevented</li><li><i class="miss"></i>Got through</li></ul>`;
}
/* Two stacks of coins, 5 cents each. Stack height is to scale. */
function coins(m) {
  const H = 9, W = 104, floor = 292, usd = v => "$" + v.toFixed(2);
  const stack = (cls, x, v) => {
    const n = v / .05, whole = Math.floor(n + 1e-9);
    const coin = (i, h) => { const y = floor - i * H - h, r = 11;
      return `<g class="coin" style="--i:${i}"><path d="M${x} ${y}v${h}a${W / 2} ${r} 0 0 0 ${W} 0v${-h}z"/><ellipse cx="${x + W / 2}" cy="${y}" rx="${W / 2}" ry="${r}"/></g>`; };
    const list = Array.from({ length: whole }, (_, i) => coin(i, H)).join("") + (n - whole > .01 ? coin(whole, (n - whole) * H) : "");
    return `<g class="${cls}">${list}<text x="${x + W / 2}" y="${floor - n * H - 24}">${usd(v)}</text></g>`;
  };
  return `<svg class="coins" viewBox="0 0 340 310" role="img" aria-label="Cost per request: ${usd(m.before)} before, ${usd(m.after)} after">
    ${stack("was", 30, m.before)}${stack("now", 200, m.after)}</svg>
    <ul class="key row">${key("was", "Before")}${key("now", "After")}</ul>`;
}
/* Illustration of the change: the same number of dots, scattered and then lined up by team */
function roadmap(m) {
  const spots = [[24,30],[71,14],[118,42],[166,20],[45,68],[97,80],[150,74],[186,58],[18,108],[62,121],[84,104],[131,112],[174,102],[36,152],[108,146],[154,150],[190,140],[22,186],[76,180],[134,187]];
  const n = m.rows.length * m.steps.length, loose = [[0,4],[2,6],[9,13],[11,15],[17,18]];
  return `<div class="road">
    <div><p><b>Before</b> Ad hoc and scattered</p><svg viewBox="0 0 208 204" role="img" aria-label="Before: loose dots with few connections">${
      loose.map(([a, b]) => `<path d="M${spots[a]}L${spots[b]}"/>`).join("")}${spots.slice(0, n).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join("")}</svg></div>
    <div><p><b>After</b> One roadmap per team</p><div class="lanes" role="img" aria-label="After: every team moves through the same steps: ${m.steps.join(", ")}">
      <div class="lane top"><span></span>${m.steps.map(s => `<em>${s}</em>`).join("")}</div>${
      m.rows.map((r, i) => `<div class="lane" style="--r:${i}"><span>${r}</span>${m.steps.map((_, k) => `<i style="--k:${k}"></i>`).join("")}</div>`).join("")}</div></div>
  </div>`;
}
const metric = m => `<div class="metric m-${m.chart}"><p class="big"><strong>${m.value}</strong> ${m.label}</p>${{ clock, target, dots, coins, roadmap }[m.chart](m)}</div>`;
function openCase(id) {
  const p = PROJECTS.find(x => x.id === id); if (!p) return;
  const c = COMPANIES[p.company], s = CASE_STUDIES[id] || {};
  const part = (name, v) => v ? `<section><h3>${name}</h3>${paras(v)}</section>` : "";
  $("case-body").innerHTML = `
    <h2 id="case-title">${s.title || plain(p.title)}</h2>
    <p class="when"><b>${c.name}</b> ${p.date}</p>
    ${p.image ? `<img class="hero${p.color ? "" : " mono"}" src="${p.image}" alt="" style="object-position:${p.imagePosition}">` : ""}
    ${s.metrics ? `<section class="metrics"><h3>Success metric${s.metrics.length > 1 ? "s" : ""}</h3><div>${s.metrics.map(metric).join("")}</div></section>` : ""}
    ${part("Description", s.description || p.summary)}
    ${part("My role", s.role || p.role)}
    ${(s.extra || []).map(x => part(x.title, x.text)).join("")}
    ${part("Biggest challenge", s.challenge || p.challenge)}
    ${part("Outcome", s.outcome)}
    ${part("Lessons learned", s.lessons || p.lessons)}`;
  if (chatOpen) setChat(false);
  clearTimeout(closing); panel.classList.remove("out");
  caseId = id;
  if (!panel.open) panel.showModal();
  $("case-scroll").scrollTop = 0;
}
function closeCase() {
  if (!panel.open) return;
  panel.classList.add("out");
  closing = setTimeout(() => { panel.classList.remove("out"); panel.close(); caseId = null; }, calm.matches ? 0 : 320);
}
document.querySelectorAll("[data-case]").forEach(b => b.onclick = () => openCase(b.dataset.case));
$("case-close").onclick = closeCase;
panel.oncancel = e => { e.preventDefault(); closeCase(); };
panel.onclick = e => { if (e.target === panel) closeCase(); };   // the dimmed page

/* ---------- Contact (not connected yet) ---------- */
$("form").onsubmit = e => { e.preventDefault(); $("form-status").textContent = "Preview only: your message wasn’t sent. The form isn’t connected yet."; };
$("resume").onclick = () => { $("resume-status").textContent = "The resume file will be added here soon."; };

/* ---------- Start (keeps typed text and the chat when the preview updates) ---------- */
const FIELDS = ["f-name", "f-email", "f-msg", "c-in"];
const hot = window.claude?.hot;
hot?.snapshot(() => ({ msgs, chatOpen, caseId, fields: FIELDS.map(i => $(i).value) }));
function start(d) {
  msgs = d?.msgs || [];
  d?.fields?.forEach((v, i) => { $(FIELDS[i]).value = v; });
  drawChat(); ready(); Motion.init(); spy();
  if (d?.chatOpen) setChat(true);
  if (d?.caseId) openCase(d.caseId);
}
hot?.ready ? hot.ready(start) : start(hot?.data);
}
