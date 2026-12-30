"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICES } from "@/data/site";
import { Arrow } from "./Arrow";
import styles from "./ServicesSection.module.css";

function Illustration({ index }: { index: number }) {
  return (
    <div className={styles.canvas} data-art={index} aria-hidden="true">
      {index === 0 && <div className={styles.browser}>
        <div className={styles.chrome}><i/><i/><i/><span>Solstice Villa</span></div>
        <img alt="" src="/work/solstice.webp" width="1680" height="1050"/>
      </div>}
      {index === 1 && <div className={styles.routing}>
        <small>Example workflow</small>
        {["New website enquiry", "Check the brief", "Prepare a reply"].map((step,i) =>
          <div key={step}><b>0{i+1}</b>{step}{i < 2 && <Arrow angle={90}/>}</div>)}
      </div>}
      {index === 2 && <div className={styles.search}>
        <small>Search preview</small>
        <div>Rank Large <span>/ Services</span></div>
        <strong>Websites &amp; web apps | Rank Large</strong>
        <p>Explore responsive website design, custom web apps and booking flows for your business.</p>
      </div>}
    </div>
  );
}

export function ServicesSection() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rows = Array.from(list.current!.children);
    const update = () => {
      const midpoint = innerHeight * .54;
      const i = rows.findIndex(row => row.getBoundingClientRect().bottom > midpoint);
      setActive(i < 0 ? rows.length-1 : i);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="services" className="block wrap" aria-labelledby="services-title" tabIndex={-1}>
      <div className="eyebrow">Services</div>
      <h2 id="services-title">From first search<br/>to <em>follow-up.</em></h2>
      <div className={styles.layout}>
        <div ref={list}>
          {SERVICES.map(({title,summary},i) =>
            <article key={title} className={styles.row}>
              <div>0{i+1}</div>
              <h3>{title}</h3><p>{summary}</p>
              {i === 1 && <a href="#automation" className={styles.try}>Explore the n8n workflow <Arrow angle={90}/></a>}
              <Illustration index={i}/>
            </article>)}
        </div>
        <div className={styles.preview}>
          {SERVICES.map(({title},i) => <div key={title} data-visible={active === i}><Illustration index={i}/></div>)}
        </div>
      </div>
    </section>
  );
}
