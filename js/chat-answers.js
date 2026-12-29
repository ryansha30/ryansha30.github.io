/* SAMPLE CHAT ANSWERS (design preview only).
   When the real model is ready, replace the body of askAssistant() with a call
   to your own server, which holds the API key. It gets the question and the
   conversation so far, and returns { text, project?, section? }. */
const TOPICS = [
  { chip: "What does Shaun do?", match: /\b(who|do|does|background|experience|career|role|job|work(ed)?)\b/i,
    text: "Shaun leads product for AI. Right now that means Product Lead at PAC, building AI-powered campaign modeling. Before that came two roles: Director of Product Management for Software and AI at Vispero, and Senior Manager of Data Management and AI Solutions at iTrade.", section: "works", go: "Browse the works" },
  { chip: "Tell me about the JAWS agent", match: /jaws|blind|screen ?reader|accessib|vispero|agent/i,
    text: "It’s an AI agent built into the JAWS screen reader. When an app or website breaks down for a blind user, they call it up, it takes a few targeted actions to get them unstuck, then steps out of the way. It was also the centerpiece of moving JAWS from perpetual licenses to subscriptions.", project: "work-2025-12", go: "See the project" },
  { chip: "How does Shaun approach AI safety?", match: /safe|risk|govern|guardrail|responsib|ethic|trust/i,
    text: "By fitting the guardrail to the risk. For Vispero’s agent, Shaun led a framework that judges the type and severity of possible harm, then acts quietly, narrates, asks first or declines. A key lesson: constant confirmations felt like punishment to blind users, so narrating became the default.", project: "work-2026-06", go: "See the project" },
  { chip: "What results stand out?", match: /result|impact|metric|outcome|number|achieve|proud/i,
    text: "At iTrade, no client was meeting the 97.5% product match rate they’d been guaranteed, and some were as low as 73%. A tiered matching system cut the share analysts handled by hand from about 30% to about 7%, and every client was back above the guarantee within a few months.", project: "work-2025-07", go: "See the project" },
  { chip: "What is Shaun working on now?", match: /\bnow\b|current|today|latest|campaign|\bpac\b|mwc|election/i,
    text: "An AI tool at PAC that finds the most cost-effective path to a minimum winning coalition. It segments voters, models what each program costs per net vote, and simulates outcomes so race managers can adjust their plan.", project: "work-2026-10", go: "See the project" },
  { chip: "How can I get in touch?", match: /contact|touch|hire|email|resume|cv|reach|available/i,
    text: "The contact section has a message form and the resume download.", section: "contact", go: "Go to contact" }
];

async function askAssistant(question, history) {
  await new Promise(r => setTimeout(r, 900));
  const exact = TOPICS.find(t => t.chip === question);
  // Specific topics are checked before the general "What does Shaun do?"
  const hit = exact || [...TOPICS.slice(1), TOPICS[0]].find(t => t.match.test(question));
  return hit || { text: "I only have sample answers in this preview, so I can’t answer that one yet. Try one of the suggestions below." };
}
