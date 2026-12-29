/* "fade": "strong" darkens the top of a bright photo so the title stays readable.
   All project content, newest first. "nav" is the short name in the sub menu.
   In a title, words between *asterisks* are set in the italic serif,
   text between ~tildes~ is orange, and text between ^carets^ is teal.
   Projects marked placeholder still need a summary and an image. */
const COMPANIES = {
  pac:     { name: "PAC",     logo: "img/pac.png" },
  vispero: { name: "Vispero", logo: "img/vispero.png" },
  itrade:  { name: "iTrade",  logo: "img/itrade.png" }
};

const PROJECTS = [
  {
    "id": "work-2026-10",
    "nav": "MWC modeling",
    "company": "pac",
    "date": "October 2026 – Present",
    "title": "~AI~-powered MWC *modeling*",
    "jobTitle": "Product Lead",
    "image": "img/crowd-color.jpg",
    "color": true,
    "imagePosition": "center 66%",
    "summary": "An AI-powered system that finds the most cost-effective path to a minimum winning coalition. It uses both language and quantitative modelling to find the cheapest path to victory as variables change across thousands of simulated elections.",
    "role": "Defining the vision and roadmap, gathering requirements from campaign strategists and field teams, prioritizing features, managing data partnerships and integrations, campaign finance and data privacy rules, aligning engineering, data science and design teams, setting success metrics, overseeing model validation and forecast accuracy, running user testing with campaign staff, planning rollout and training for campaigns, and reporting progress to PAC leadership and donors.",
    "challenge": "Getting clean, reliable data. The AI can only chart a meaningful path to victory if voter data is accurate: affinity scores and voting history decide whether a voter is base, GOTV or persuasion, and how to reach them. Much of the data also came from partners, who had to run the programs they committed to and report the results back. That partner data kept the models aligned with real-world outcomes, but it also made the whole process dependent on partners following through.",
    "lessons": "The models were very effective at surfacing promising paths to the MWC and the win number, and at ruling out bad ones quickly. For race managers tracking many races, building programs and reacting to a shifting landscape, that put core race-management know-how in everyone's hands and got the whole team into the right range fast. But the last 5–10% still took the judgment and instinct that only come from years in the field. The AI narrowed the options; experienced people made the final call. Human oversight paired with AI was the winning approach."
  },
  {
    "id": "work-2026-06",
    "nav": "AI governance",
    "company": "vispero",
    "date": "June 2026",
    "title": "~AI~ that *asks first*",
    "jobTitle": "Director, Product Management - Software & AI",
    "image": "img/asks-first.jpg",
    "color": true,
    "imagePosition": "100% 25%",
    "summary": "A bounded autonomy framework for Agentic AI, purpose built for the blind. The framework teaches the agent to recognize harm, judge its severity, and then respond safely while protecting the user's autonomy.",
    "role": "Leading the team, keeping the agent compliant with AI governance and regulations like the EU AI Act, managing MDR certification for the product as a medical device in Europe, deciding whether to build our own framework or rely on the model providers' safeguards, making the budget case for the work, advocating for blind and low-vision users throughout, making sure guardrails protected users without slowing the agent down or hurting the experience, building a scenario registry to automate safety testing, running those scenarios through the agent, logging results in Confident AI, and tracking and fixing policy violations.",
    "challenge": "Balancing protection with autonomy. Without guardrails, the agent took the user's request and ran with it. That's dangerous when one wrong step can send money, post to the wrong Slack channel or follow a phishing link. Risk also scales with context: the same steps that move $50 can move $5M. But sighted people don't have an agent checking whether they're allowed to click a link, so every guardrail risked becoming a barrier that policed blind users' intent and took away the independence the agent was meant to give them. We had to protect users and meet our legal obligations without becoming paternalistic.",
    "lessons": "Blind users have a much higher tolerance for risk than we expected. They told us constant confirmations felt like punishment, a burden sighted users never face, and that the jump in independence and productivity was worth occasional mistakes. Narrating what the agent was doing turned out to be the right default for most actions: users stayed informed without being stopped. An instant, always-available stop command gave them control at any moment. We kept confirmations for truly high-stakes actions and refusals for illegal requests. The lesson was that responsible AI for people with disabilities means trusting users with their own risk decisions and designing guardrails that support their autonomy, not stand in its way."
  },
  {
    "id": "work-2025-12",
    "nav": "AI agent for JAWS",
    "company": "vispero",
    "date": "December 2025",
    "title": "~AI~ *agent* for JAWS",
    "jobTitle": "Director, Product Management - Software and AI",
    "image": "img/jaws-agent.jpg",
    "color": true,
    "fade": "strong",
    "imagePosition": "100% 20%",
    "summary": "An in-context AI agent built into the JAWS screen reader to help blind and low-vision users get unstuck when digital experiences break down. The agent was also the centerpiece of moving JAWS from perpetual licenses to subscriptions; giving people real ongoing value while giving the business more predictable revenue.",
    "role": "Leading the team of AI engineers and product managers, supporting the business shift from perpetual licenses to subscriptions, making sure the agent delivered enough value to justify a recurring cost for a community with high unemployment, owning the roadmap, setting pricing and usage strategy, monitoring and optimizing agent usage costs, making sure the agent acted safely, keeping the product compliant with AI regulations, running user testing, managing alpha and beta rollouts, working with channel partners and dealers on messaging, timelines and enablement, coordinating launch with marketing, sales and support, and presenting at conferences and trade shows to build excitement in the blind and low-vision community.",
    "challenge": "Cost. Agentic actions are expensive, and long-running tasks could cost a dollar or more each. We needed people to use the agent often enough that it became part of their daily routine, but heavy use across a large user base could have made the feature lose money. Alpha testing made this harder. Users quickly started asking the agent to play solitaire, play games and write papers, treating it like a general-purpose chatbot instead of a get-unstuck helper. We didn't want to fight that instinct, because it showed how valuable the agent was, so we explored pricing models, usage tiers and a partnership with Anthropic for lower rates on guaranteed subscribers to make it financially viable.",
    "lessons": "In-context agents have to be fast. When a background assistant spends a few minutes on a task, people do something else while they wait. But an agent that takes over your computer leaves you stuck until it finishes, so users feel every second. That pushed us toward headless interaction: doing as much as possible through integrations, APIs and backend calls so users could keep working while the agent did its job. We also learned that once an agent is good, users will want it to do everything. The product, pricing and architecture all need to plan for that from day one, not treat it as a surprise."
  },
  {
    "id": "work-2025-07",
    "nav": "Product mapping",
    "company": "itrade",
    "date": "July 2025",
    "title": "~IA/AI~ *product* mapping",
    "jobTitle": "Senior Manager, Data Management and AI Solutions",
    "image": "img/product-mapping.jpg",
    "color": true,
    "imagePosition": "70% 40%",
    "summary": "A tiered product mapping system that uses intelligent automation and artificial intelligence to link incoming product data to client catalogues. From simple to sophisticated, the system uses close text matching, semantics, and then AI reasoning to create matches automatically.",
    "role": "Leading the data management team, meeting with clients in person to own the SLA problem and rebuild their trust, auditing the mapping process end to end to find where it broke down, finding where AI and intelligent automation could improve analyst workflows, designing the tiered matching approach, delivering every client back within SLA, keeping customer success, professional services and sales up to date on each client's status and talking points, and turning recovered clients into champions by documenting wins and writing case studies so the results could be repeated.",
    "challenge": "Winning back clients who had stopped trusting us. Clients chose iTrade because we guaranteed 97.5% of their incoming data would be mapped. When I took over, not a single client met that SLA, and some were as low as 73%. Before anything could be fixed, I had to meet with clients, own the history I inherited, and convince them we could be great partners again. Then the hard part was actually delivering, with a team buried in manual mapping and a rules engine that couldn't reason about anything outside its if/then logic.",
    "lessons": "Don't throw out what works. The static rules were already doing a lot of the work, so we kept them as the first tier and added smarter, more expensive methods only where they were needed. Each tier caught what the one before it missed, which kept costs and processing time down and saved AI for the hardest cases. Humans stayed in the loop for the final 7%, where their judgment mattered most. Fixing the trust problem with clients mattered as much as fixing the data. The recovery only held because we communicated openly, delivered results we could show and turned clients into champions."
  },
  {
    "id": "work-2024-08",
    "nav": "Workflow design",
    "company": "itrade",
    "date": "August 2024",
    "title": "^Human^-~AI~ *workflow* design",
    "jobTitle": "Senior Manager, Data Management and AI Solutions",
    "image": "img/workflow-color.jpg",
    "color": true,
    "fade": "strong",
    "imagePosition": "100% 40%",
    "summary": "A simple but extremely powerful tool that helps business functions find the places where AI can help the most. An LLM-powered library builds playbooks, success stories, and lessons learned, and gives leadership a company-wide view of where the biggest opportunities are and who is working on them.",
    "role": "Coming up with the idea, designing the assessment model and AI involvement scale, building the tool myself, connecting it to an LLM for playbook and success story lookup, championing it across departments, securing leadership support for a company-wide rollout, helping teams complete their assessments and pick their first automation targets, and turning the results into reporting that tied AI effort to business outcomes for the executive team.",
    "challenge": "Getting a whole company to adopt a tool built outside any formal mandate. I was a data management leader, not an executive, so every team had to see value for itself before it would invest time. The assessment had to be quick enough that busy teams would actually finish it, and detailed enough that the results meant something to leadership. It also had to feel like a way for teams to find opportunities, not an audit of how they spend their time.",
    "lessons": "The people doing the work know best where AI can help, so the tool's job was to make that knowledge visible. Once teams saw their week broken into hours and activities, the opportunities became obvious and they took off on their own. Leadership needed a better way to measure AI's impact than usage numbers, and time saved on real work gave them a way to show the investment was paying off. The idea came from automating my own team's work, and that turned out to be a pattern worth spreading: the best way to get a company using AI is to give everyone the same chance to find their own wins."
  }
];
