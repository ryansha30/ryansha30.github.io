/* Chat answers.
   The suggested questions use the written answers below, so they cost nothing.
   Everything else goes to the Cloudflare Worker, which holds the OpenAI key. */

// EDIT THESE TWO. Both are safe to publish. Never put an OpenAI key in this file.
const CHAT_URL = "https://portfolio-chat.YOUR-SUBDOMAIN.workers.dev";
const TURNSTILE_SITE_KEY = "YOUR-TURNSTILE-SITE-KEY";

const TOPICS = [
  { chip: "What does Shaun do?",
    text: "Shaun leads product for AI. Right now that means Product Lead at PAC, building AI-powered campaign modeling. Before that came two roles: Director of Product Management for Software and AI at Vispero, and Senior Manager of Data Management and AI Solutions at iTrade.", section: "works", go: "Browse the works" },
  { chip: "Tell me about the JAWS agent",
    text: "It’s an AI agent built into the JAWS screen reader. When an app or website breaks down for a blind user, they call it up, it takes a few targeted actions to get them unstuck, then steps out of the way. It was also the centerpiece of moving JAWS from perpetual licenses to subscriptions.", project: "work-2025-12", go: "See the project" },
  { chip: "How does Shaun approach AI safety?",
    text: "By fitting the guardrail to the risk. For Vispero’s agent, Shaun led a framework that judges the type and severity of possible harm, then acts quietly, narrates, asks first or declines. A key lesson: constant confirmations felt like punishment to blind users, so narrating became the default.", project: "work-2026-06", go: "See the project" },
  { chip: "What results stand out?",
    text: "At iTrade, no client was meeting the 97.5% product match rate they’d been guaranteed, and some were as low as 73%. A tiered matching system cut the share analysts handled by hand from about 30% to about 7%, and every client was back above the guarantee within a few months.", project: "work-2025-07", go: "See the project" },
  { chip: "What is Shaun working on now?",
    text: "An AI tool at PAC that finds the most cost-effective path to a minimum winning coalition. It segments voters, models what each program costs per net vote, and simulates outcomes so race managers can adjust their plan.", project: "work-2026-10", go: "See the project" },
  { chip: "How can I get in touch?",
    text: "Use the message form in the contact section, or connect with Shaun on LinkedIn.", section: "contact", go: "Go to contact" }
];

/* Cloudflare's bot check. It loads on the first typed question. */
let turnstileScript, turnstileWidget;
function loadTurnstile() {
  return turnstileScript ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.onload = resolve;
    s.onerror = () => { turnstileScript = undefined; reject(new Error("The human check couldn’t load. An ad blocker may be stopping it.")); };
    document.head.append(s);
  });
}
/* Each token works once, so every question gets a fresh one. */
async function humanToken() {
  await loadTurnstile();
  if (turnstileWidget !== undefined) window.turnstile.remove(turnstileWidget);
  return new Promise((resolve, reject) => {
    const failed = () => reject(new Error("The human check didn’t pass. Please refresh and try again."));
    turnstileWidget = window.turnstile.render("#human-check", {
      sitekey: TURNSTILE_SITE_KEY,
      appearance: "interaction-only",
      callback: resolve,
      "error-callback": failed,
      "timeout-callback": failed
    });
  });
}

const failedReplies = new Set();

/* history is the conversation so far, ending with the new question. */
async function askAssistant(question, history) {
  const written = TOPICS.find(t => t.chip === question);
  if (written) return written;
  try {
    // Leave out error messages and the questions that caused them
    const messages = history
      .filter((m, i) => !failedReplies.has(m.text) && !failedReplies.has(history[i + 1]?.text))
      .slice(-7)
      .map(m => ({ role: m.who === "me" ? "user" : "assistant", content: m.text }));
    const token = await humanToken();
    const res = await fetch(CHAT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, messages })
    }).catch(() => { throw new Error("I can’t be reached right now. Please try again later."); });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.reply) throw new Error(data.error || "Something went wrong. Please try again later.");
    return { text: data.reply };
  } catch (err) {
    failedReplies.add(err.message);
    return { text: err.message, section: "contact", go: "Contact Shaun instead" };
  }
}
