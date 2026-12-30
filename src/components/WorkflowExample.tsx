"use client";

import { useState } from "react";
import run from "@/data/triage-run.json";
import { Arrow } from "./Arrow";
import styles from "./WorkflowExample.module.css";

const ready = run.results.filter(row => row.route === "Ready to scope").length;
const paths = {
  inbox: "M3 14l3-9h12l3 9v5H3zM3 14h5l2 2h4l2-2h5",
  clean: "M9 3h11v12h-3M4 8h11v13H4zM7 14l2 2 3-4",
  split: "M3 12h4c6 0 3-7 9-7h5m-3-3 3 3-3 3M7 12c6 0 3 7 9 7h5m-3-3 3 3-3 3",
  draft: "M20 13v7H4V4h7M9 15l1-4L19 2l3 3-9 9z",
};

function Step({icon, label, detail}: {icon: keyof typeof paths; label: string; detail: string}) {
  return <div className={styles.step}>
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[icon]} stroke="currentColor" fill="none" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
    <div>{label}<small>{detail}</small></div>
  </div>;
}

export function WorkflowExample() {
  const [index,setIndex] = useState(0);
  const row = run.results[index];
  return (
    <section id="automation" className={styles.section} aria-labelledby="automation-title">
      <div className="wrap">
        <div className="eyebrow">Automation example · n8n</div>
        <div className={styles.intro}>
          <h2 id="automation-title">From enquiry<br/>to <em>reply draft.</em></h2>
          <p>This n8n workflow removes repeat requests, checks the brief and drafts a reply for review. Select a sample enquiry to see how it was handled.</p>
        </div>
        <div className={styles.panel}>
          <div className={styles.bar}>
            <strong>Enquiry triage</strong>
            <span>n8n · Saved sample run</span>
          </div>
          <div className={styles.flow}>
            <Step icon="inbox" label="Enquiries" detail={run.input + " received"}/>
            <Step icon="clean" label="Deduplicate" detail={run.results.length + " unique"}/>
            <Step icon="split" label="Check brief" detail="Topic & timing"/>
            <div className={styles.routes} role="group" aria-label="Select a sample by route">
              {["Ready to scope","Needs details"].map((route,i) =>
                <button key={route} aria-pressed={route === row.route}
                  onClick={() => setIndex(run.results.findIndex(item => item.route === route))}>
                  {route} <b>{i === 0 ? ready : run.results.length-ready}</b>
                </button>
              )}
            </div>
            <Step icon="draft" label="Draft replies" detail={run.results.length + " for review"}/>
          </div>
          <div className={styles.review}>
            <div className={styles.queue} role="group" aria-label="Sample enquiries">
              {run.results.map((item,i) => <button key={item.message} onClick={() => setIndex(i)}
                aria-pressed={index === i}>
                <span>0{i+1}</span>{item.topic}<Arrow angle={0} size={17}/>
              </button>)}
            </div>
            <div aria-live="polite" aria-atomic="true">
              <div key={row.message} className={styles.detail}>
                <small>Enquiry · {row.target || "Timing unspecified"}</small>
                <p>“{row.message}”</p>
                <small>Next step · {row.next}</small>
                <p>{row.draft}</p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.note}>Sample data from a completed workflow run. No emails were sent.</div>
      </div>
    </section>
  );
}
