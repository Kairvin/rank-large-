"use client";

import { useState } from "react";
import { TOOLS } from "@/data/site";
import { Arrow } from "./Arrow";
import { ToolIcon } from "./ToolIcon";
import { routeEnquiry, SAMPLE } from "@/data/enquiry";
import styles from "./Integrations.module.css";

const benefits = [
  ["A clear scope", "Agree on the pages, features and cost before the build starts."],
  ["One connected workflow", "Plan the journey from the first search to the enquiry in your inbox."],
  ["Your accounts, your code", "Keep control of hosting, domains and tools with a documented handover."],
];

function Mark({ tool }: {tool: typeof TOOLS[number]}) {
  return <b aria-hidden="true" className={styles.mark} style={{color: tool.color}}><ToolIcon name={tool.name}/></b>;
}

export function Integrations() {
  const [index,setIndex] = useState(0);
  const [paused,setPaused] = useState(false);
  const [message, setMessage] = useState(SAMPLE);
  const [result, setResult] = useState<ReturnType<typeof routeEnquiry> | null>(null);
  const [copyLabel, setCopyLabel] = useState("Copy text");
  const tool = TOOLS[index];
  const output = result?.outputs[tool.name];

  function reset() {
    setResult(null);
    setMessage(SAMPLE);
    setCopyLabel("Copy text");
  }

  async function copy() {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output.body);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select the text to copy");
    }
  }
  return (
    <section id="integrations" className={styles.integrations} aria-labelledby="plug-title">
      <div className={`block wrap ${styles.plug}`}>
        <div>
          <div className="eyebrow">Integrations</div>
          <h2 id="plug-title">Plug into <em>anything.</em></h2>
          <p>Try a separate browser demo. Edit the enquiry to preview a spreadsheet row, a task or a message.</p>
          <div className={styles.tools} role="group" aria-label="Example destination">
            {TOOLS.slice(0,4).map((item,i) => <button key={item.name} aria-pressed={index === i} onClick={() => { setIndex(i); setCopyLabel("Copy text"); }}>
              <Mark tool={item}/>{item.name}<Arrow angle={0}/>
            </button>)}
          </div>
        </div>
        <form className={styles.diagram} aria-label="Enquiry automation example" onSubmit={event => {
          event.preventDefault();
          if (message.trim()) {
            setResult(routeEnquiry(message));
            setCopyLabel("Copy text");
          }
        }}>
          <div className={styles.entry}>
            <div><label htmlFor="enquiry">Sample enquiry</label>
              <button type="button" onClick={reset}>Reset</button>
            </div>
            <textarea id="enquiry" maxLength={280} rows={3} required value={message} onChange={event => {
              setMessage(event.target.value);
              setResult(null);
            }}/>
            <button type="submit" className="pill" disabled={!message.trim()}>Generate preview <Arrow angle={90}/></button>
          </div>
          <div className={styles.line} />
          <div id="destination" className={styles.output} aria-live="polite" aria-atomic="true">
            <div key={tool.name} className={styles.node}>
              <Mark tool={tool}/><div><small>{tool.name}</small>{output?.title ?? tool.action}</div>
              {result && <small>{result.topic}</small>}
            </div>
            {result && output && <div className={styles.result}>
              <p>{output.body}</p>
              {tool.name === "Google Sheets" ?
                <a href={"data:text/csv;charset=utf-8," + encodeURIComponent(result.csv)} download="sample-enquiry.csv">Download CSV <Arrow angle={90} size={16}/></a>
                : <button type="button" onClick={copy}>{copyLabel}</button>}
            </div>}
          </div>
          <small>Local demo · Nothing is sent to these tools</small>
        </form>
      </div>

      <section className={`block ${styles.benefits}`}>
        <div className="wrap">
          <h2>Why teams <em>choose us.</em></h2>
          <div className={styles.columns}>
            {benefits.map(([title,copy],i) => <article key={title}>
              <div aria-hidden="true" className={styles.symbol}>
                {[0,1,2].map(j => <i key={j} style={{transform:`rotate(${i * 30 * j}deg) translateX(${(j-1)*10}px)`}}/>)}
              </div>
              <h3>{title}</h3><p>{copy}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className={`block ${styles.examples}`} aria-label="Illustrative integrations">
        <div className={`wrap ${styles.heading}`}>
          <div>
            <div className="eyebrow">Example tools</div>
            <h2>Integrations that <em>just click.</em></h2>
          </div>
          <button className="pill light" onClick={() => setPaused(!paused)}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
              <path fill="currentColor" d={paused ? "M3 1L15 8L3 15Z" : "M3 2h3v12H3zM10 2h3v12h-3z"}/>
            </svg>
            {paused ? "Resume" : "Pause"}
          </button>
        </div>
        <div className={styles.window} tabIndex={0} role="group" aria-label="Example workflows. Focus to pause." onTouchStart={() => setPaused(true)}>
          <div className={styles.rail} data-paused={paused}>
            {[0,1].map(group => <ul key={group} aria-hidden={group === 1}>
              {TOOLS.map(item => <li key={item.name}>
                <Mark tool={item}/><small>{item.category}</small>
                <h3>{item.name}</h3><p>{item.action}</p>
              </li>)}
            </ul>)}
          </div>
        </div>
      </section>
    </section>
  );
}
