export const SITE_CONFIG = {
  name: "Rank Large",
  navItems: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Integrations", href: "#integrations" },
    { label: "FAQ", href: "#faq" },
  ],
  // Only enable after confirming ownership of the event and its duration.
  booking: { verifiedCalUrl: "https://cal.com/kairvinkukkar/30min", contactEmail: "" },
};

export const SERVICES = [
  {
    title: "Websites & web apps",
    summary: "From a portfolio to a booking flow, we design and build responsive pages around what people come to do.",
  },
  {
    title: "Automations",
    summary: "Turn a form submission into a record, a team notification and a follow-up email without copying details between tools.",
  },
  {
    title: "SEO",
    summary: "We structure pages around real search questions, refine titles and descriptions, and check how search engines can reach your content.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "What happens on the intro call?",
    answer: "Bring a page, an idea or a task your team repeats. We’ll spend 30 minutes talking through what needs to change and what to tackle first. The call is free.",
  },
  {
    question: "Can we start with just one service?",
    answer: "Yes. A website redesign, a single automation or a technical SEO review can each be a standalone project.",
  },
  {
    question: "Can you work with our existing tools?",
    answer: "We’ll review your setup, check which integrations and permissions are available, and agree on what to connect before requesting access.",
  },
  {
    question: "Can you guarantee search rankings?",
    answer: "No. Rankings depend on competition and changes to search engines. We focus on page structure, performance and content that answers visitors’ questions.",
  },
  {
    question: "Who owns the code and accounts?",
    answer: "You do. The code, domain, hosting and connected tools stay in your accounts. We walk you through the setup at handover.",
  },
];

// Illustrative tools only. No credentials or API calls are involved.
export const TOOLS = [
  { name: "Google Sheets", color: "#11794d", category: "Spreadsheets", action: "Add a row" },
  { name: "Slack", color: "#672869", category: "Messaging", action: "Post a message" },
  { name: "Notion", color: "#1b2024", category: "Workspace", action: "Create a page" },
  { name: "Gmail", color: "#be3f33", category: "Email", action: "Draft a reply" },
  { name: "HubSpot", color: "#c4491a", category: "CRM", action: "Add a contact" },
  { name: "Airtable", color: "#2065a3", category: "Database", action: "Create a record" },
  { name: "Trello", color: "#0559af", category: "Project planning", action: "Add a card" },
  { name: "Asana", color: "#bd3955", category: "Tasks", action: "Assign a task" },
];
