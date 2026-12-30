"use client";

import { useEffect, useRef, useState } from "react";
import { PROJECT_SLOTS as projects } from "@/data/projects";
import { Arrow } from "./Arrow";
import styles from "./WorkShowcase.module.css";

// Positions in the original 3 × 3 reveal, relative to the centre project.
const cells = [[0,0],[1,0],[1,-1],[-1,-1],[0,1],[-1,0],[0,-1],[-1,1],[1,1]];
const capabilities = ["Web & apps", "Automation", "SEO"];
const total = projects.length;
const wrap = (i: number) => ((i % total) + total) % total;
const distance = (i: number) => wrap(i + total / 2) - total / 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function segment(t: number, start: number, end: number) {
  const x = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return x * x * (3 - 2 * x);
}

// Measured in viewport heights. Each move ends with a short reading pause.
const stops = { Overview: 1.24, Carousel: 3.72, Focus: 4.55 };
const end = 4.7;
type Mode = keyof typeof stops;

export function WorkShowcase() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const deck = useRef<HTMLDivElement>(null);
  const command = useRef<(i: number | null, mode?: Mode) => void>(() => {});
  const touch = useRef<[number,number] | null>(null);
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<Mode>("Focus");
  const [views, setViews] = useState<Record<number,number>>({});
  const project = projects[index];
  const view = project.views[views[index] ?? 0];

  useEffect(() => {
    const section = track.current!;
    const pin = stage.current!;
    const viewport = deck.current!;
    const cards = Array.from(viewport.children) as HTMLElement[];
    const progress = pin.querySelector<HTMLElement>("[data-progress]")!;
    let raf = 0, position = 0, selected = 0, manual: number | null = null;
    let from = 0, started = 0, lastT = 0, previousMode: Mode = "Focus";
    let width = 0, height = 0, cardWidth = 0, travel = 0, top = 0;
    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw); };
    function measure() {
      width = viewport.clientWidth;
      height = viewport.clientHeight;
      cardWidth = cards[0].offsetWidth;
      travel = section.offsetHeight - pin.offsetHeight;
      top = parseFloat(getComputedStyle(pin).top) || 0;
      schedule();
    }
    function draw(now: number) {
      raf = 0;
      if (travel <= 0 || !cardWidth) return;
      const y = top - section.getBoundingClientRect().top;
      const t = end * Math.min(1, Math.max(0, y / travel));
      const pull = segment(t, .04, 1.06);
      const orbit = segment(t, 1.43, 2.1);
      const focus = segment(t, 3.86, 4.53);
      // Manual choices own the carousel until the visitor returns to the opening.
      if (t < .52 && lastT >= .52) manual = null;
      lastT = t;
      const automatic = segment(t,2.16,2.57) + segment(t,2.7,3.1) + segment(t,3.22,3.64);
      const tween = orbit === 0 ? 1 : segment(now - started, 0, 520);
      position = manual === null ? automatic : mix(from, from + distance(manual - from), tween);
      if (manual !== null && tween < 1) schedule();
      const current = manual ?? wrap(Math.round(position));
      if (selected !== current) { selected = current; setIndex(current); }
      const phase = t < .54 || t > 4.15 ? "Focus" : t < 1.78 ? "Overview" : "Carousel";
      if (previousMode !== phase) { previousMode = phase; setMode(phase); }
      progress.style.transform = `scaleX(${t / end})`;

      const gap = width < 700 ? 6 : 14;
      const tile = Math.min((width * .94 - gap*2)/3, (height - gap*2)*1.6/3);
      const gridScale = tile/cardWidth;
      const mobile = width < 700;
      const base = mix(1, gridScale, pull);
      const orbitScale = mix(mobile ? .76 : .66, 1, focus);
      cards.forEach((el, i) => {
        const [col,row] = cells[i];
        const isProject = i < total;
        const d = isProject ? distance(i - position) : 0;
        const depth = Math.abs(d);
        const spread = cardWidth * base;
        const x = col * (spread + gap);
        const y = row * (spread / 1.6 + gap);
        const arcX = d * cardWidth * orbitScale * mix(.92,1.15,focus);
        const arcY = Math.min(height*.11, cardWidth*.065) * depth;
        const scale = mix(base, orbitScale / (1 + depth * .38), orbit);
        const opacity = i === 0 ? 1 : segment(pull,0,.48);
        const recession = 1 - segment(depth,1.85,2.85);
        const alpha = isProject
          ? opacity * mix(1, recession, segment(orbit,0,.23))
              * mix(1, 1 - .22*Math.min(depth,2), orbit) * (1-focus*Math.min(depth,1))
          : opacity * (1-segment(t,1.37,1.59));
        const tx = isProject ? mix(x,arcX,orbit) : x;
        const ty = isProject ? mix(y,arcY,orbit) : y;
        el.style.transform = `translate(-50%,-50%) translate3d(${tx}px,${ty}px,0) perspective(1400px) rotateY(${isProject ? -Math.sign(d)*Math.min(depth,1)*26*orbit : 0}deg) scale(${isProject ? scale : base})`;
        el.style.opacity = String(alpha);
        el.style.zIndex = String(orbit > .3 ? Math.round(30-depth*8) : i === 0 ? 5 : 1);
        el.style.pointerEvents = alpha > .25 && isProject ? "auto" : "none";
      });
    }
    command.current = (next, destination) => {
      if (next !== null || destination === "Focus") {
        if (next !== null) {
          selected = wrap(next);
          setIndex(selected);
        }
        manual = selected;
        from = lastT <= 1.43 ? selected : position;
        started = performance.now();
      }
      if (travel <= 0) {
        if (destination) {
          previousMode = destination;
          setMode(destination);
        }
        return;
      }
      if (destination) {
        const start = window.scrollY + section.getBoundingClientRect().top - top;
        const stop = destination === "Carousel" && manual === null ? 2.1 : stops[destination];
        window.scrollTo({top: start + travel * stop/end, behavior: "smooth"});
      }
      schedule();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(viewport);
    observer.observe(cards[0]);
    measure();
    window.addEventListener("scroll", schedule, {passive:true});
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  function choose(i: number, focus = false) {
    command.current(i, focus ? "Focus" : mode === "Carousel" ? undefined : "Carousel");
  }

  return (
    <section ref={track} id="work" className={styles.work} aria-labelledby="work-title" tabIndex={-1}
      onKeyDown={event => {
        if (event.altKey || event.metaKey || event.ctrlKey) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          choose(index + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}>
      <div className={styles.stage} ref={stage} data-mode={mode}>
        <div className={styles.head}>
          <h2 id="work-title">Selected <em>work</em></h2>
          <div className={styles.modes} role="group" aria-label="Portfolio layout">
            {(Object.keys(stops) as Mode[]).map(name =>
              <button key={name} aria-pressed={mode === name} onClick={() => command.current(null,name)}>{name}</button>)}
          </div>
          <a href="#services">Skip work <Arrow angle={90} size={16}/></a>
        </div>
        <div ref={deck} className={styles.deck} aria-hidden="true"
          onTouchStart={({touches}) => { touch.current = touches.length === 1 ? [touches[0].clientX,touches[0].clientY] : null; }}
          onTouchEnd={({changedTouches}) => {
            if (!touch.current) return;
            const dx = changedTouches[0].clientX - touch.current[0];
            const dy = changedTouches[0].clientY - touch.current[1];
            if (Math.abs(dx) > Math.max(42,Math.abs(dy)*1.5)) choose(index - Math.sign(dx));
            touch.current = null;
          }}>
          {projects.map(({title,views: pages}, i) =>
            <div key={title} className={styles.card} data-current={i === index}
              onClick={() => { if (mode !== "Focus" || i !== index) choose(i,true); }}>
              {pages.length ? pages.map(({image}, j) => (
                <img key={image} src={`/work/${image}`} alt="" data-show={j === (views[i] ?? 0)} />
              )) : <div className={styles.blank}>Placeholder {i+1}</div>}
            </div>
          )}
          {capabilities.map(label => <div key={label} className={styles.tile}>{label}</div>)}
        </div>
        <div className={styles.caption}>
          <h3 aria-live="polite" aria-atomic="true"><span>0{index+1} / 06</span>{project.title}</h3>
          <div className={styles.details}>
            {project.views.length > 1 && <div className={styles.switch} role="group" aria-label={project.title + " views"}>
              {project.views.map((page,i) => <button key={page.name} aria-pressed={view === page}
                onClick={() => setViews(prev => ({...prev, [index]:i}))}>{page.name}</button>)}
            </div>}
            {view && <a href={view.href} target="_blank" rel="noopener noreferrer" className="pill">View Project <Arrow size={17}/></a>}
          </div>
        </div>
        <div className={styles.controls} role="group" aria-label="Choose project">
          <button className="circle" aria-label="Previous project" onClick={() => choose(index-1)}><Arrow angle={180}/></button>
          {projects.map(({title,views: pages},i) =>
            <button className={styles.number} key={title} aria-label={title} aria-pressed={i === index} onClick={() => choose(i,true)}>
              {pages.length > 0 && <img src={`/work/${pages[views[i] ?? 0].image}`} alt=""/>}
              <span>0{i+1}</span>
            </button>)}
          <button className="circle" aria-label="Next project" onClick={() => choose(index+1)}><Arrow angle={0}/></button>
        </div>
        <div className={styles.progress} data-progress="" />
      </div>
    </section>
  );
}
