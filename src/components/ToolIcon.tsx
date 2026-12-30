// Small vector marks for the illustrative tool directory.
const symbols: Record<string, React.ReactNode> = {
  "Google Sheets": <>
    <path fill="#159964" d="M5 1h9l5 5v17H5z"/>
    <path fill="#90d7b4" d="M14 1v5h5z"/>
    <path fill="none" stroke="white" strokeWidth="1.1" d="M8 11h8v7H8zm0 3.5h8M11 11v7"/>
  </>,
  Slack: ["#38bce5","#22ae80","#efad26","#dc1c5b"].map((color,i) =>
    <g key={color} fill={color} transform={`rotate(${90*i} 12 12)`}>
      <path d="M3.5 7H9a2.2 2.2 0 0 1 0 4.4H3.5a2.2 2.2 0 1 1 0-4.4M11.2 6H9a2.2 2.2 0 1 1 2.2-2.2z"/>
    </g>),
  Notion: <>
    <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" d="M2 3l15-1 5 4v15L7 22l-5-4zM2 3l5 4 15-1M7 7v15"/>
    <path fill="currentColor" d="M9 9h4l4 6V9.8h-1V8.5h4v1h-1v10h-2l-5-7.4V18h1v1.3H9V18h1v-8H9z"/>
  </>,
  Gmail: <>
    <path fill="#4285f4" d="M1 7h4v13H1z"/><path fill="#34a853" d="M19 7h4v13h-4z"/>
    <path fill="#e84436" d="M1 8V5q0-2 2-1l9 6.5L21 4q2-1 2 1v3l-11 8z"/>
    <path fill="#fbbc04" d="M19 5.5L21 4q2-1 2 1v3l-4 3z"/>
  </>,
  HubSpot: <g fill="currentColor">
    <circle cx="15" cy="13" r="5"/><circle cx="4" cy="5" r="2.4"/><circle cx="15" cy="3" r="1.8"/><circle cx="7" cy="21" r="1.9"/>
    <path d="M4 5l11 8V3m0 10l-8 8" fill="none" stroke="currentColor" strokeWidth="1.9"/>
    <circle cx="15" cy="13" r="2" fill="white"/>
  </g>,
  Airtable: <>
    <path fill="#fcb72b" d="M1 6l11-4 11 4-11 4z"/>
    <path fill="#219cdf" d="M13 12l10-4v10l-10 4z"/>
    <path fill="#ed475f" d="M1 8l10 4v10L1 18z"/>
  </>,
  Trello: <>
    <rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor"/>
    <rect x="5" y="5" width="6" height="13" rx="1" fill="white"/>
    <rect x="13" y="5" width="6" height="9" rx="1" fill="white"/>
  </>,
  Asana: <g fill="#f55665"><circle cx="12" cy="6.5" r="4.8"/><circle cx="6" cy="17" r="4.8"/><circle cx="18" cy="17" r="4.8"/></g>,
};

export function ToolIcon({ name }: { name: string }) {
  return symbols[name] ? <svg width="63%" viewBox="0 0 24 24" aria-hidden="true">{symbols[name]}</svg> : name.charAt(0);
}
