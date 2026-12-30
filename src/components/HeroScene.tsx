"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow } from "./Arrow";
import styles from "./HeroScene.module.css";

const scenes = [
  { name: "Mountain ridge", src: "/images/ridge.webp", video: "/media/ridge.mp4", loop: true },
  { name: "Fjord", src: "/images/fjord.webp", poster: "/media/fjord.webp", video: "/media/fjord.mp4", loop: false },
  { name: "Dunes", src: "/images/dunes.webp", poster: "/media/dunes.webp", video: "/media/dunes.mp4", loop: false },
];

export function HeroScene() {
  const [scene, setScene] = useState(0);
  const [motion, setMotion] = useState(false);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [ended, setEnded] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  const current = scenes[scene];
  const action = ended ? "Replay" : paused ? "Play" : "Pause";

  function selectScene(next: number) {
    if (next === scene) return;
    setReady(false);
    setFailed(false);
    setEnded(false);
    setScene(next);
  }

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setMotion(!preference.matches);
      setReady(false);
      setEnded(false);
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = player.current;
    if (!video || failed) return;
    let visible = false;
    let active = true;
    const sync = () => {
      if (ended || paused || document.hidden || !visible) {
        video.pause();
        return;
      }
      video.play().catch(error => {
        if (active && error.name !== "AbortError") setPaused(true);
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      active = false;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [scene, motion, failed, paused, ended]);

  return (
    <section className={styles.hero} id="top" aria-labelledby="headline">
      <div className={styles.scenery} aria-hidden="true">
        {scenes.map(({src,poster,name}, i) => (
          <img key={src} src={motion && !(failed && scene === i) ? poster ?? src : src}
            data-scene={motion && !failed ? name : undefined} alt=""
            fetchPriority={i === 0 ? "high" : "low"} data-active={scene === i} />
        ))}
        {motion && !failed && <video ref={player} key={current.video} src={current.video} poster={current.poster ?? current.src}
          muted loop={current.loop} playsInline preload="auto" data-scene={current.name} data-active={ready}
          onEnded={() => setEnded(true)} onLoadedData={() => setReady(true)} onError={() => setFailed(true)} />}
      </div>
      <div className={`wrap ${styles.copy}`}>
        <h1 id="headline">Websites that<br/>go <em>further</em><span>.</span></h1>
        <p>We build websites and web apps, automate everyday tasks, and help people find you with SEO.</p>
        <div className={styles.actions}>
          <a className="pill" href="#work">Explore Work <Arrow angle={90} /></a>
          <a className="pill light" href="#book">Book Call <Arrow /></a>
        </div>
      </div>
      <div className={`wrap ${styles.bottom}`}>
        <a href="#work" className={styles.scroll}><Arrow angle={90} size={18}/><span>Scroll to explore</span></a>
        <div role="group" aria-label="Choose landscape" className={styles.strip}>
          {motion && !failed && ready &&
            <button className={styles.playback} aria-label={`${action} ${current.name.toLowerCase()} video`}
              onClick={() => {
                if (ended) {
                  if (player.current) player.current.currentTime = 0;
                  setEnded(false);
                } else setPaused(!paused);
              }}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                {ended ? <path d="M2 2v5h5M2.5 7a6 6 0 1 1 1 5" stroke="currentColor" strokeWidth="1.7" fill="none"/> :
                  <path fill="currentColor" d={paused ? "M3 1L15 8L3 15Z" : "M3 2h3v12H3zM10 2h3v12h-3z"}/>}
              </svg>
            </button>}
          {scenes.map(({src,name}, i) => (
            <button key={src} aria-label={name} aria-pressed={scene === i} onClick={() => selectScene(i)}>
              <img src={src} alt=""/>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
