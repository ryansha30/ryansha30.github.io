/* Case studies, shown in the side panel. One entry per project id (see data.js).
   A project without an entry here falls back to the role, challenge and lessons in data.js.

   metrics: each one draws a big number and a chart.
     clock:  before and after in minutes, drawn on a 12-hour dial (12 hours at most)
     target: percent of the target's area each circle fills. Smaller is more accurate.
     dots:   100 dots each for before and after, filled up to the percent prevented
     coins:  before and after in dollars, drawn as stacks of 5-cent coins
     roadmap: an illustration, no numbers. Scattered dots become one row of steps per team
   extra: optional sections of your own, shown after My role.
   Long sections are lists of paragraphs. */
const CASE_STUDIES = {
  "work-2026-10": {
    title: "AI-powered Minimum Winning Coalition (MWC) modeling",
    metrics: [
      { value: "83%", label: "less time to model a race", chart: "clock", before: 706, after: 120 },
      { value: "12%", label: "increase in race modeling accuracy", chart: "target", before: 21.25, after: 12 }
    ],
    description: [
      "This tool helps race managers find the most cost-effective path to a minimum winning coalition. It pairs large language models with quantitative models and segments voters using data from leading voter data providers. It then works out what each campaign program costs per net vote, and simulates how the race could play out as conditions change.",
      "Race managers start with the cheapest viable path to victory. From there they can adjust their programs and see how the odds of closing the gap shift across thousands of simulated elections."
    ],
    role: [
      "As product lead, I set the vision and roadmap based on what campaign strategists and field teams told us they needed. I prioritized features, defined our success metrics, and kept engineering and design working in step with data science.",
      "I managed our data partnerships and integrations, and I was responsible for keeping the product within campaign finance and data privacy rules. I also oversaw model validation and forecast accuracy.",
      "I ran user testing with campaign staff, then planned the rollout and the training that went with it. PAC leadership and donors got regular progress updates from me along the way."
    ],
    challenge: [
      "Getting clean, reliable data was the hardest part. Affinity scores and voting history determine whether a voter is treated as base, GOTV or persuasion, and that decides how a campaign reaches them. When those inputs are wrong, the path to victory is wrong too.",
      "Much of the data came from partners, who had to run the programs they had committed to and report the results back. Their reporting kept the models tied to what was happening in the field. It also meant we depended on every partner following through."
    ],
    outcome: [
      "Race managers can now model many times more races than before. They use that range to focus on winnable races where there is a cost-effective path to victory."
    ],
    lessons: [
      "The models were very good at surfacing promising paths to the win number, and they ruled out bad ones quickly. That mattered to race managers who were tracking many races while the landscape kept shifting under them. It put core race-management know-how in everyone\u2019s hands and got the whole team into the right range fast.",
      "The last 5\u201310% still took the kind of judgment that comes from years in the field. The AI narrowed the options, then experienced people made the final call. Keeping that human oversight in place is a big part of why the approach worked."
    ]
  },

  "work-2026-06": {
    title: "Bounded autonomy framework for agentic AI risk evaluation",
    metrics: [
      { value: "91%", label: "of harms prevented in simulated testing, up from 24%", chart: "dots", before: 24, after: 91 }
    ],
    description: [
      "This framework governs an AI agent built for blind and low-vision people who use the JAWS screen reader. The agent can act anywhere on the user\u2019s computer, on the web or in desktop apps. It works from the user\u2019s request, along with screenshots and the accessibility tree, and it can click, type, scroll and drag its way through a form or a multi-step workflow.",
      "The framework teaches the agent to recognize different types of harm: financial, reputational, security and privacy, medical, and physical. The agent judges how severe the harm could be in context, then picks a response. It might go ahead without interrupting, or narrate as it works. When the stakes are higher it asks for confirmation, and some requests it declines. Every decision is logged, which leaves an auditable record that the agent acted in good faith."
    ],
    role: [
      "I led the team and managed compliance, which covered regulations like the EU AI Act and the product\u2019s MDR certification as a medical device in Europe. I also had to decide whether we should build our own framework or rely on the model providers\u2019 safeguards, and I made the budget case for the work.",
      "To automate our safety testing, I built a registry of scenarios and ran them through the agent. I logged the results in Confident AI, then tracked and fixed the policy violations that turned up.",
      "I advocated for blind and low-vision users the whole way through. The guardrails had to protect people without slowing the agent down or making it frustrating to use."
    ],
    challenge: [
      "The hard part was balancing protection with autonomy. Without guardrails, the agent took a request and ran with it. That gets dangerous when a single wrong step can send money or follow a phishing link. It could also post to the wrong Slack channel. Risk grows with context too, because the same steps that move $50 can move $5 million.",
      "Sighted people don\u2019t have an agent checking whether they\u2019re allowed to click a link. Every guardrail we added risked policing a blind user\u2019s intent and taking away the independence the agent was meant to give them. We needed to protect people and meet our legal obligations without becoming paternalistic."
    ],
    outcome: [
      "Trust went up drastically in our alpha group. Users had been very cautious about invoking the agent. With the framework in place, they were fully confident it could handle their daily tasks safely."
    ],
    lessons: [
      "Blind users had a much higher tolerance for risk than we expected. They told us constant confirmations felt like punishment, a burden sighted users never face. An occasional mistake was worth it to them for the jump in independence and productivity.",
      "Narrating what the agent was doing turned out to be the right default for most actions, because it kept users informed while they kept moving. They could also stop the agent instantly at any point. We saved confirmations for the truly high-stakes actions and had the agent refuse illegal requests.",
      "I came away convinced that responsible AI for people with disabilities starts with trusting them to make their own decisions about risk. Good guardrails support that autonomy."
    ]
  },

  "work-2025-12": {
    title: "Building an AI agent worth subscribing to",
    metrics: [
      { value: "77%", label: "lower cost for each agent request", chart: "coins", before: 1.37, after: 0.32 }
    ],
    description: [
      "This AI agent is built into the JAWS screen reader and helps blind and low-vision users get unstuck when a digital experience breaks down.",
      "Much of the web and desktop software isn’t designed for blind users. Meaning is often carried by color or layout, and controls are frequently mislabeled. Dynamic interfaces force people to keep rebuilding their mental map of the screen. A sighted person can recover from that in seconds. A blind user may have to ask someone for help or give up on the task.",
      "Users can call the agent up anywhere. It takes a few targeted actions to get them back on track, then steps out of the way. The agent was also the centerpiece of moving JAWS from perpetual licenses to subscriptions, giving people ongoing value and the business more predictable revenue."
    ],
    role: [
      "I led the team of AI engineers and product managers and owned the roadmap. I also set our pricing and usage strategy. Unemployment is high in the blind community, so the agent had to be worth its recurring cost.",
      "I ran user testing and managed the alpha and beta rollouts. I was responsible for making sure the agent acted safely and for keeping the product compliant with AI regulations. For launch, I coordinated with marketing, sales and support."
    ],
    extra: [
      { title: "Making it affordable to run", text: [
        "The subscription depended on the agent being inexpensive to operate. If it cost too much to support, we couldn’t have offered a price our users could afford and still made money.",
        "A lot of work went into bringing that cost down. Model routing matched each request to the right model for the job, and effective caching kept us from paying to process the same content again. We used summarization and compaction to keep long sessions small. Careful tool scoping and action planning helped the agent finish in fewer steps, and we worked hard to keep it out of agentic loops. The same work made the agent faster and easier to trust."
      ] },
      { title: "Building support for subscriptions", text: [
        "The market was very resistant to subscriptions, and Vispero was taking a lot of criticism for the move. I worked with our channel partners and dealers every day to build support for it. We went through messaging and timelines together, and I made sure dealers had what they needed to explain the change to their own customers.",
        "I also took the case directly to the community. I presented on stage at conferences like CSUN and ran dealer summits. The customer advocacy groups I built helped shift how people saw the change and what they would get for their money."
      ] }
    ],
    challenge: [
      "Cost was the biggest challenge. Agentic actions are expensive, and a long-running task could cost a dollar or more. We wanted people to use the agent often enough that it became part of their daily routine. Heavy use across a large user base could have made the feature lose money.",
      "Alpha testing made this harder. Users quickly started asking the agent to play solitaire and write papers, treating it like a general-purpose chatbot. We didn’t want to fight that instinct, because it showed how valuable the agent was to them. To make it financially viable, we explored pricing models and usage tiers, along with a partnership with Anthropic for lower rates on guaranteed subscribers."
    ],
    outcome: [
      "Cutting the cost of a request from $1.37 to $0.32 let us offer a subscription at a price people could afford. The value came through clearly, and our customers, dealers and channel partners understood the reason for moving to recurring revenue."
    ],
    lessons: [
      "In-context agents have to be fast. When a background assistant spends a few minutes on a task, people do something else while they wait. An agent that takes over your computer leaves you stuck until it finishes, so you feel every second. That pushed us toward headless interaction, where the agent does as much as it can through integrations and backend calls while the user keeps working.",
      "We also learned that once an agent is good, people want it to do everything. The product, pricing and architecture need to plan for that from day one."
    ]
  },

  "work-2024-08": {
    title: "A company-wide tool for finding automation opportunities and tracking AI-shifting",
    metrics: [
      { value: "Every team", label: "and function got its own AIOps roadmap", chart: "roadmap",
        rows: ["Marketing", "Sales", "Product", "Engineering", "All other teams"], steps: ["Find", "Build", "Track", "Report"] }
    ],
    description: [
      "Companies are spending heavily on AI, but most leaders can’t say where it’s paying off. Token usage tells them people are using AI. It says very little about whether anyone is more productive. I built a company-wide tool to close that gap.",
      "Each team picks its function, such as marketing or engineering, and the work it’s responsible for delivering. The team breaks that work into everyday activities and estimates how many hours each one takes per week. Then it rates how much AI already helps, on a scale from fully human to fully AI. In a few minutes, the team has a clear map of where its time goes and where AI could help most.",
      "Teams flag the activities they plan to automate first, which gives leadership a company-wide view of the biggest opportunities and who’s working on them. An LLM-powered library offers playbooks for automating each activity, along with success stories and lessons learned."
    ],
    role: [
      "The tool was my idea. I designed the assessment model and the AI involvement scale, then built the tool myself. I also connected it to an LLM so teams could look up playbooks and success stories.",
      "I championed it across departments and secured leadership support for a company-wide rollout. From there I helped teams complete their assessments and pick their first automation targets. I turned the results into reporting for the executive team that tied AI effort to business outcomes."
    ],
    challenge: [
      "I had to get a whole company to adopt a tool that had no formal mandate behind it. I was a data management leader without executive authority, so every team had to see the value for itself before it would invest the time.",
      "The assessment had to be quick enough for busy teams to finish and still detailed enough to mean something to leadership. I also had to be careful about how it came across. Teams needed to see it as a way to find opportunities, and it couldn’t feel like an audit of how they spend their time."
    ],
    outcome: [
      "Before the tool, this work was ad hoc and scattered across the company. Afterward, every team had a quick way to find opportunities for AI-shifting and build playbooks around them. Teams tracked their progress in the same place and reported the change to leadership.",
      "Teams moved fast once they could see their own opportunities, and productivity rose noticeably. The tool became a standing part of executive leadership meetings."
    ],
    lessons: [
      "The people doing the work know best where AI can help. Once teams saw their week broken into hours and activities, the opportunities became obvious and they took off on their own.",
      "Leadership needed a better measure of AI’s impact than usage numbers. Time saved on real work gave them a way to show the investment was paying off.",
      "The idea came from automating my own team’s work, and it turned out to be worth spreading. If you want a whole company to use AI, give everyone the same chance to find their own wins."
    ]
  }
};
