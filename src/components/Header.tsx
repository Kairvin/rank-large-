"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "@/data/site";
import { Arrow } from "./Arrow";
import styles from "./Header.module.css";

export function Header() {
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = SITE_CONFIG.navItems.map(({ href }) => document.querySelector(href));
    const measure = () => {
      setScrolled(scrollY > 28);
      const probe = innerHeight * .35;
      const index = sections.findIndex(el => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= probe && rect.bottom >= probe;
      });
      setActive(SITE_CONFIG.navItems[index]?.href ?? "");
      if (innerWidth > 850 && drawer.current?.open) drawer.current.close();
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const links = SITE_CONFIG.navItems.map(({ label, href }) => (
    <a key={href} href={href} aria-current={active === href ? "location" : undefined}
      onClick={() => drawer.current?.close()}>{label}</a>
  ));

  return (
    <header className={styles.header} data-scrolled={scrolled}>
      <div className={`wrap ${styles.inner}`}>
        <a className="brand" href="#top" aria-label="Rank Large home">
          <img src="/images/rank-large-logo-dark.png" width="500" height="166" alt="Rank Large"/>
        </a>
        <nav aria-label="Primary" className={styles.links}>{links}</nav>
        <a className="pill" href="#book">Book Call <Arrow /></a>
        <button className={`circle ${styles.menu}`} aria-label="Open menu" aria-expanded={open} aria-controls="menu"
          onClick={() => { drawer.current?.showModal(); setOpen(true); }}>
          <svg width="22" height="22" aria-hidden="true"><path d="M2 8h18M2 14h18" stroke="currentColor" strokeWidth="1.6"/></svg>
        </button>
      </div>
      <dialog id="menu" aria-label="Menu" ref={drawer} className={styles.drawer}
        onClose={() => setOpen(false)} onClick={event => { if (event.target === drawer.current) drawer.current.close(); }}>
        <div>
          <button className="circle" aria-label="Close menu" onClick={() => drawer.current?.close()}>✕</button>
          <nav aria-label="Mobile">{links}<a href="#book" onClick={() => drawer.current?.close()}>Book Call <Arrow/></a></nav>
        </div>
      </dialog>
    </header>
  );
}
