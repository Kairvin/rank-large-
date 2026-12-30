import { SITE_CONFIG } from "./site";

// This example runs entirely in the visitor's browser.
export const SAMPLE = "We need a new website for our restaurant with an online menu and reservations.";

const routes = [
  { match: /\b(automation[s]?|automate|manual|notifications?|inbox|workflows?|spreadsheet[s]?|sync|reminders?)\b/i,
    topic: "Automation", next: "Map the manual steps", question: "Which tools do you use for this task today?" },
  { match: /\b(seo|search|google|rankings?|traffic)\b/i,
    topic: "SEO", next: "Review search visibility", question: "Which page and search terms should we look at first?" },
  { match: /\b(apps?|portals?|dashboards?|logins?)\b/i,
    topic: "Web app", next: "Outline the user flow", question: "What should a user be able to do after signing in?" },
  { match: /\b(websites?|sites?|pages?|menus?|redesign|landing|reservations?)\b/i,
    topic: "Website", next: "Plan the site structure", question: "Which pages would you like to include at launch?" },
];

export function routeEnquiry(text: string) {
  const message = text.trim().replace(/\s+/g, " ");
  const route = routes.find(rule => rule.match.test(message)) ??
    { topic: "General", next: "Clarify the brief", question: "What would you like to change first?" };
  const {topic, next, question} = route;
  const summary = [topic, message, next];
  const outputs: Record<string, {title:string; body:string}> = {
    "Google Sheets": { title: "Spreadsheet row", body: summary.join("  ·  ") },
    Slack: { title: "Team message", body: `New ${topic.toLowerCase()} enquiry — “${message}”\nNext step — ${next}.` },
    Notion: { title: "Task brief", body: `${next}\nRequest — ${message}\nFollow up — ${question}` },
    Gmail: { title: "Reply draft", body: `Thanks for getting in touch. ${question}${SITE_CONFIG.booking.verifiedCalUrl ? "\n\nYou can also pick a time to talk here — " + SITE_CONFIG.booking.verifiedCalUrl : ""}` },
  };
  // Prevent spreadsheet software interpreting pasted enquiry text as a formula.
  const cells = summary.map(value => {
    const safe = /^[=+@-]/.test(value) ? "'" + value : value;
    return '"' + safe.replaceAll('"','""') + '"';
  });
  const csv = "Topic,Enquiry,Next step\r\n" + cells.join(",") + "\r\n";
  return { topic, outputs, csv };
}
