/* My story: a horizontal timeline drawn to scale.
   Roles alternate above and below the axis, so roles that overlap in time
   show as bars running side by side. Add an entry to extend it; keep them in
   order of start year. Text between ~tildes~ is orange. icon: a 24 by 24 line drawing. */
const STORY = [
  { from: 2004, to: 2009, role: "Technology Consultant", title: "Diagnose before you prescribe.",
    text: "A lot of clients hire you to fix a problem, and then you get in there and it's the wrong problem. (This happens more than you'd think.) So you have to find the real one, and you have to do it without making anybody feel dumb for missing it. Consulting taught me to be curious about everything. I ask a lot of questions, and I've learned how to push back on an assumption without being a jerk about it. I also learned how to talk about technical stuff in terms of what it means for the business, so people can actually decide something. And ~being the smartest person in the room is overrated, by the way. I'd rather help everybody else in there make a better call~.",
    icon: "M4 5h16v11h-8l-5 4v-4H4z" },
  { from: 2007, to: 2011, role: "Industry Analyst", title: "Find the signal in the noise.",
    text: "Spend enough time evaluating technology companies and you'll find out that every single one is a market leader. Also a pioneer, and a disruptor! (~I'm still waiting to meet the vendor who says they're about average~.) So you learn to listen to the pitch and then go do your own digging. After a while you start noticing how one thing connects to another, and you get better at telling who built something new and who just has a really good marketing department. There's always way more information than anybody has time to read. My job was to get through it and tell people what I thought it meant, plainly enough that they could go do something about it.",
    icon: "M5 20V11M12 20V4M19 20v-6" },
  { from: 2012, to: 2015, role: "Software Engineer", title: "Complexity is easy. Simplicity is earned.",
    text: "You can build almost anything if you've got enough time and coffee. I learned in engineering to ask whether anybody needs it first. Clever code is fun to write, but the best engineers I've known spend more of their time figuring out how the whole system works and asking why it has the limits it has. They figure it's all going to change at some point, so they build it with that in mind. I also learned to be nice to whoever had to maintain the things I built! It was often me, by the way, six months later, wondering what on earth I was thinking.",
    icon: "M8 6l-6 6 6 6M16 6l6 6-6 6" },
  { from: 2013, to: 2017, role: "Product Designer", title: "Fall in love with the problem.",
    text: "Nobody wakes up in the morning hoping to interact with a beautifully designed dropdown menu. People have things they want to accomplish, and our products are either helping them or getting in their way. Product design taught me to ~see the world through someone else’s eyes,~ interrogate my own assumptions, and balance human needs with business realities. The most rewarding design decisions aren’t always the ones that add something remarkable. Sometimes they’re the ones that make something unnecessary disappear.",
    icon: "M4 20l1-5L16 4l4 4L9 19zM13 7l4 4" },
  { from: 2017, to: 2018, role: "Customer Success Director, Startup", title: "Build customers, not just a customer base.",
    text: "Being employee number six at a startup that would eventually become a billion-dollar company offers a fascinating education in what actually drives growth. ~Early customers aren’t just revenue; they’re your research department, your quality assurance team, your advocates, and occasionally your harshest critics.~ Listen to them obsessively, but learn to distinguish individual requests from universal needs. The secret is turning extraordinary individual customer experiences into something repeatable and scalable. Heroics are great for startups. Systems are what make them empires.",
    icon: "M12 20S4 15 4 9.500a4 4 0 0 1 8-1 4 4 0 0 1 8 1C20 15 12 20 12 20z" },
  { from: 2018, to: 2021, role: "Head of UX Center of Excellence", title: "Make excellence repeatable.",
    text: "Building a center of excellence taught me that an organization’s design maturity cannot depend on a handful of exceptionally talented people. It requires shared principles, clearly defined competencies, practical playbooks, and a culture that relentlessly pursues better outcomes. The challenge is creating consistency without suffocating creativity, and establishing standards without becoming the design police. ~The ultimate measure of success isn’t how much great work your team delivers, but how much great work the entire organization becomes capable of delivering.~",
    icon: "M12 4v6M12 10l-7 6M12 10l7 6M12 2.500a1.500 1.500 0 1 0 .01 0M4 16a2 2 0 1 0 .01 0M20 16a2 2 0 1 0 .01 0" },
  { from: 2021, to: 2026, role: "AI Leader", title: "Chase outcomes, not tokens.",
    text: "AI is a remarkably powerful answer to a surprisingly large number of questions. Unfortunately, organizations often forget to ask the questions first. Effective AI leadership means understanding how value is created, challenging existing workflows, eliminating unnecessary work, automating the repeatable, and reimagining products around capabilities that didn’t previously exist. It’s knowing where human judgment matters and where technology can do the heavy lifting. ~A million tokens consumed is not a business outcome. A million hours reclaimed for more meaningful work just might be.~",
    icon: "M12 3l2.200 6.800L21 12l-6.800 2.200L12 21l-2.200-6.800L3 12l6.800-2.200z" }
];

const Story = (() => {
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  const first = STORY[0].from, last = Math.max(...STORY.map(s => s.to));
  const box = document.getElementById("story-scroll"), track = document.getElementById("story-track");
  const prev = document.getElementById("story-prev"), next = document.getElementById("story-next");
  const card = document.getElementById("story-card");
  let active = -1, lock = 0;
  const head = s => `<p class="when2"><b>${s.from}–${s.to}</b> <span>${s.role}</span></p>`;
  const body = s => `<h3>${s.title}</h3><p class="told">${s.text.replace(/~(.+?)~/g, "<mark>$1</mark>")}</p>`;

  track.style.setProperty("--years", last - first);
  track.innerHTML = STORY.map((s, i) => `
    <li class="${i % 2 ? "below" : "above"}" style="--at:${s.from - first};--n:${i}">
      <div class="said">${head(s)}${body(s)}</div>
      <span class="mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s.icon}"/></svg></span>
    </li>`).join("") +
    `<li class="axis" aria-hidden="true">
      ${STORY.map((s, i) => `<i class="${i % 2 ? "below" : "above"}" style="--at:${s.from - first};--len:${s.to - s.from};--n:${i}"></i>`).join("")}
      ${Array.from({ length: last - first + 1 }, (_, i) => `<span style="--at:${i}">${first + i}</span>`).join("")}
    </li>`;
  const items = [...track.querySelectorAll("li:not(.axis)")], bars = [...track.querySelectorAll(".axis i")];

  function setActive(i) {
    if (i === active) return;
    active = i;
    items.forEach((el, n) => { el.classList.toggle("on", n === i); n === i ? el.setAttribute("aria-current", "true") : el.removeAttribute("aria-current"); });
    bars.forEach((el, n) => el.classList.toggle("on", n === i));
    card.innerHTML = head(STORY[i]) + body(STORY[i]);   // phones show the full text here, one role at a time
    prev.disabled = i === 0; next.disabled = i === items.length - 1;
  }
  /* The reading line slides from the first marker to the last as you scroll across,
     so every role gets its turn even though the ends can't scroll to the middle. */
  const max = () => box.scrollWidth - box.clientWidth;
  const x = i => items[i].offsetLeft;
  const span = () => x(items.length - 1) - x(0);
  const rate = () => Math.min(1, max() / span());   // 1 on phones: each role stops at the left margin
  const lineAt = s => x(0) + s / rate();
  function follow() {
    if (lock || max() <= 0) return;
    const line = lineAt(box.scrollLeft);
    let best = 0;
    items.forEach((_, i) => { if (Math.abs(x(i) - line) < Math.abs(x(best) - line)) best = i; });
    setActive(best);
  }
  const hold = () => { clearTimeout(lock); lock = setTimeout(() => { lock = 0; }, 180); };
  function go(i) {
    i = Math.min(items.length - 1, Math.max(0, i));
    setActive(i); hold();
    box.scrollTo({ left: (x(i) - x(0)) * rate(), behavior: calm.matches ? "auto" : "smooth" });
  }

  prev.onclick = () => go(active - 1);
  next.onclick = () => go(active + 1);
  box.addEventListener("scroll", () => { if (lock) hold(); else follow(); }, { passive: true });
  box.onkeydown = e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d) { e.preventDefault(); go(active + d); }
  };
  // Drag with a mouse; touch and trackpads scroll natively
  let drag = null;
  box.onpointerdown = e => { if (e.pointerType === "mouse" && e.button === 0) drag = { x: e.clientX, left: box.scrollLeft, moved: false }; };
  addEventListener("pointermove", e => {
    if (!drag) return;
    const d = e.clientX - drag.x;
    if (Math.abs(d) > 5) { drag.moved = true; box.classList.add("drag"); }
    if (drag.moved) box.scrollLeft = drag.left - d;
  });
  addEventListener("pointerup", e => {
    if (!drag) return;
    const moved = drag.moved; drag = null; box.classList.remove("drag");
    if (moved) return;
    const i = items.indexOf(e.target.closest?.("#story-track li"));
    if (i >= 0) go(i);
  });

  setActive(0);
  // Draw the bars in order the first time the timeline comes into view
  if (!calm.matches) {
    track.classList.add("wait");
    new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { track.classList.replace("wait", "draw"); io.disconnect(); } }, { threshold: .25 }).observe(box);
  }
})();
