/* My story: one tile per lesson.
   Edit the words and photos here. Where each tile sits is in index.html
   (data-lesson) and how it looks is in css/site.css.
   title: text between *asterisks* is set in the italic serif.
   text:  the lesson. now: the "How I work now" panel.
   photo: keep roughly the same proportions, with the subject where it is now. */
const LESSONS = {
  problem: {
    title: "Right answer. *Wrong problem.*",
    photo: "img/story-problem.jpg", alt: "Colleagues around a table, one of them pointing at a process diagram",
    text: "A lot of clients hire you to fix a problem, and then you get in there and it's the wrong problem. (This happens more than you'd think.) So you have to find the real one, and you have to do it without making anybody feel dumb for missing it. Consulting taught me to be curious about everything. I ask a lot of questions, and I've learned how to push back on an assumption without being a jerk about it. I also learned how to talk about technical stuff in terms of what it means for the business, so people can actually decide something. And being the smartest person in the room is overrated, by the way. I'd rather help everybody else in there make a better call.",
    now: "I spend the first few meetings asking questions and hold off on solutions. Before anybody builds anything, I write the problem down in one sentence and get the room to agree on it. If we can't, we've just found the real work."
  },
  signal: {
    title: "Everyone's a *market leader.*",
    photo: "img/story-signal.jpg", alt: "A man comparing a glossy brochure with a plain printed report",
    text: "Spend enough time evaluating technology companies and you'll find out that every single one is a market leader. Also a pioneer, and a disruptor! (I'm still waiting to meet the vendor who says they're about average.) So you learn to listen to the pitch and then go do your own digging. After a while you start noticing how one thing connects to another, and you get better at telling who built something new and who just has a really good marketing department. There's always way more information than anybody has time to read. My job was to get through it and tell people what I thought it meant, plainly enough that they could go do something about it.",
    now: "I treat every big claim as a question, including my own. Before I recommend a tool or a strategy, I go find the evidence for it, and then I look just as hard for the reason I'm wrong. What people get from me is short, and it has an opinion in it."
  },
  future: {
    title: "Be nice to *future you.*",
    photo: "img/story-future.jpg", alt: "An engineer explaining a diagram on a whiteboard while a colleague listens",
    text: "You can build almost anything if you've got enough time and coffee. I learned in engineering to ask whether anybody needs it first. Clever code is fun to write, but the best engineers I've known spend more of their time figuring out how the whole system works and asking why it has the limits it has. They figure it's all going to change at some point, so they build it with that in mind. I also learned to be nice to whoever had to maintain the things I built! It was often me, by the way, six months later, wondering what on earth I was thinking.",
    now: "I ask \"who needs this?\" before \"can we build it?\" I scope the smallest version that proves the point, and I ask who's going to own it a year from now. If nobody raises a hand, we're not ready to build it."
  },
  dropdowns: {
    title: "Nobody dreams of *dropdowns.*",
    photo: "img/story-dropdowns.jpg", alt: "A woman frowning at a laptop with a form in her hand while a man takes notes",
    text: "Nobody wakes up in the morning hoping to use a beautifully designed dropdown menu. People need to get things done, and whatever we built is either helping or it's in the way. I've had to get used to being wrong about which one it is. There were times when I was absolutely sure I knew how people were going to use something ... and then I watched them try. Ouch! And the business still has to make money, so you're always working out how to do right by the person using it and keep the lights on too. Some of my favorite design decisions were the ones where we took something out and nobody missed it.",
    now: "I put rough work in front of real people early, while it's still cheap to be wrong. I watch more than I ask. And I bring the same question to every review: what can we take out?"
  },
  heroics: {
    title: "Heroics *don't scale.*",
    photo: "img/story-heroics.jpg", alt: "A woman draping a red cape over a railing above a busy operations floor",
    text: "I was employee number six at a startup that eventually became a billion-dollar company. You learn a lot about growth that way, and most of it comes from customers. You listen to everything they say. Then somebody asks for a feature, loudly, and you have to work out whether everybody needs it or just him. Early on you'll do pretty much anything to make one customer happy, and you should. But at some point you have to figure out how to do it again for the next customer, and the thousand after that, without anybody having to save the day. Heroics are great when there are six of you. After that, you'd better have some systems.",
    now: "When somebody asks for a feature, I ask what they were trying to do when they needed it. Then I go see how many other people are stuck in the same spot. And if the team has to save the day twice, I figure we're missing a system."
  },
  goodwork: {
    title: "Good work shouldn't *give notice.*",
    photo: "img/story-goodwork.jpg", alt: "A design team pinning up screens and using a pattern book",
    text: "When I was building a center of excellence, I saw how much trouble you're in if all the good design comes from the same four or five people. They get busy, or they take another job, and the good work goes with them. So you write things down. You agree on what good design is and what a designer at each level ought to be able to do, and you put together playbooks people will really use. Getting everybody to keep wanting the work to be better is harder, because you can't put that in a playbook. And you do need some standards, or every product looks like it came from a different company. Just don't overdo it. Nobody invites the design police to lunch.",
    now: "I build teams that don't need me in every room. We write down what good looks like, show real examples, and keep the rules short enough to remember. Then I ask people to break one when they've got a better idea."
  },
  automate: {
    title: "Ask before you *automate.*",
    photo: "img/story-automate.jpg", alt: "Two people studying a prototype part",
    text: "AI is a really good answer to a lot of questions. The trouble is, companies keep buying the answer before anybody's asked the question. I like to start with how the business makes its money and how the work gets done today. You'll usually find some work nobody needs to be doing at all, so get rid of that before you go and automate it. Then hand the repetitive stuff to the AI and keep a person on anything that takes judgment. Once that's going, you get to the fun part, which is looking at your products and asking what you could build now that you couldn't have built two years ago.",
    now: "I start with the workflow and leave the model for later. We map how the work gets done, cut what nobody needs, and agree on the number that has to move. Then we decide what goes to AI, what stays with a person, and how we'll know it worked."
  }
};

/* The artwork around each photo. view: the drawing's viewBox. clip: a shape from
   index.html. back and front: shapes behind and in front of the photo.
   tint: front shapes color the photo instead of covering it. */
const ART = {
  problem: {
    view: "0 0 280 480", tint: true,
    back: `<circle cx="206" cy="362" r="86" fill="none" stroke="#0b0b0b" stroke-width="40"/>`,
    front: `<circle cx="206" cy="362" r="86" fill="none" stroke="#e85d04" stroke-width="40"/>`
  },
  signal: {
    view: "0 0 472 400", clip: "tri", tint: true,
    back: `<circle cx="400" cy="292" r="92" fill="#e85d04"/><path d="M-40 400L70 190L190 400Z" fill="#666666" stroke="#666666" stroke-width="30" stroke-linejoin="round"/>`,
    front: `<g clip-path="url(#c-tri2)"><circle cx="400" cy="292" r="92" fill="#e85d04"/></g><clipPath id="c-tri2"><path transform="translate(33 8) scale(406 392)" d="M.5 .02C.57 .02 .62 .06 .66 .13L.97 .76C1.03 .88 .96 .98 .84 .98L.16 .98C.04 .98 -.03 .88 .03 .76L.34 .13C.38 .06 .43 .02 .5 .02Z"/></clipPath>`
  },
  future: {
    view: "0 0 300 300", clip: "step", tint: true,
    back: `<g fill="none" stroke="#e85d04" stroke-width="2"><path d="M299 1H119V61H179V121H239V181H299ZM239 1V121M179 1V61M299 61H179M299 121H239"/></g>`,
    front: `<rect x="204" y="168" width="96" height="132" rx="18" fill="#e85d04"/>`
  },
  dropdowns: {
    view: "0 0 320 326",
    back: `<circle cx="96" cy="230" r="88" fill="#1c1c1c"/>`,
    front: `<circle cx="262" cy="270" r="34" fill="#e85d04"/>`
  },
  heroics: {
    view: "0 0 520 400", clip: "pill",
    back: `<rect x="250" y="210" width="380" height="130" rx="65" transform="rotate(-38 440 275)" fill="#e85d04"/><rect x="-80" y="40" width="300" height="84" rx="42" transform="rotate(-38 70 82)" fill="#1c1c1c"/>`
  },
  goodwork: {
    view: "0 0 360 360", clip: "clover",
    front: `<circle cx="263" cy="263" r="97" fill="#e85d04" style="mix-blend-mode: multiply"/><circle cx="97" cy="97" r="88" fill="none" stroke="#1c1c1c" stroke-width="18"/>`
  },
  automate: {
    view: "0 0 680 469", clip: "star",
    back: `<circle cx="560" cy="-10" r="230" fill="#0b0b0b"/><path transform="translate(-10 300) scale(150)" fill="#0b0b0b" d="M.5 0C.55 0 .58 .03 .6 .08C.66 .24 .76 .34 .92 .4C.97 .42 1 .45 1 .5C1 .55 .97 .58 .92 .6C.76 .66 .66 .76 .6 .92C.58 .97 .55 1 .5 1C.45 1 .42 .97 .4 .92C.34 .76 .24 .66 .08 .6C.03 .58 0 .55 0 .5C0 .45 .03 .42 .08 .4C.24 .34 .34 .24 .4 .08C.42 .03 .45 0 .5 0Z"/><path transform="translate(596 356) scale(92)" fill="#f4f4f4" d="M.5 0C.55 0 .58 .03 .6 .08C.66 .24 .76 .34 .92 .4C.97 .42 1 .45 1 .5C1 .55 .97 .58 .92 .6C.76 .66 .66 .76 .6 .92C.58 .97 .55 1 .5 1C.45 1 .42 .97 .4 .92C.34 .76 .24 .66 .08 .6C.03 .58 0 .55 0 .5C0 .45 .03 .42 .08 .4C.24 .34 .34 .24 .4 .08C.42 .03 .45 0 .5 0Z"/>`
  }
};

document.querySelectorAll("[data-lesson]").forEach(tile => {
  const id = tile.dataset.lesson, s = LESSONS[id], a = ART[id];
  const draw = (shapes, side) => shapes
    ? `<svg class="${side}" viewBox="${a.view}" aria-hidden="true">${shapes}</svg>` : "";
  tile.innerHTML = `
    <h3>${s.title.replace(/\*(.+?)\*/g, "<em>$1</em>")}</h3>
    <div class="art"><div class="stage">
      ${draw(a.back, "back")}
      <img src="${s.photo}" alt="${s.alt}" loading="lazy"${a.clip ? ` style="clip-path:url(#clip-${a.clip})"` : ""}>
      ${draw(a.front, a.tint ? "front tint" : "front")}
    </div></div>
    <p class="told">${s.text}</p>
    <div class="now"><h4>How I work now</h4><p>${s.now}</p></div>`;
});
