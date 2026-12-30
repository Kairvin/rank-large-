/* ==========================================================================
   Rank Large — Interactive Choreography, Accessible Carousel & Simulations
   Zero external dependencies. Fully reversible scroll, reduced-motion safe.
   ========================================================================== */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const isDesktopStage = window.matchMedia("(min-width: 960px)");

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeInOutCubic = (t) => {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const range = (p, start, end) => clamp((p - start) / (end - start), 0, 1);

/* --------------------------------------------------------------------------
   1. Persistent Header Scroll State & Accessible Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");

  let ticking = false;
  const updateScrolled = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
    ticking = false;
  };
  updateScrolled();
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrolled);
      }
    },
    { passive: true }
  );

  if (!toggle || !menu) return;

  const setOpen = (open, restoreFocus = false) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    if (!open && restoreFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      setOpen(false, true);
    }
  });

  isDesktopStage.addEventListener("change", (e) => {
    if (e.matches && !menu.hidden) setOpen(false);
  });
}

/* --------------------------------------------------------------------------
   2. Hero Preview Strip Pause / Play Toggle (WCAG 2.2.2)
   -------------------------------------------------------------------------- */
function initMarqueeToggle() {
  const btn = document.getElementById("strip-toggle");
  const viewport = document.getElementById("hero-marquee");
  if (!btn || !viewport) return;

  const label = btn.querySelector(".strip-toggle-text");
  btn.addEventListener("click", () => {
    const paused = viewport.classList.toggle("is-paused");
    btn.dataset.paused = String(paused);
    if (label) label.textContent = paused ? "Play strip" : "Pause strip";
  });
}

/* --------------------------------------------------------------------------
   3. Project Details Dialog Data & Native <dialog> Handler
   -------------------------------------------------------------------------- */
const PROJECT_DETAILS = {
  rouge: {
    kicker: "Personal template example · Live site",
    title: "ROUGE — Contemporary Dining Template",
    summary:
      "A multi-page restaurant website template built to showcase editorial typography, atmospheric imagery, an interactive menu book, and gallery field notes.",
    disclosure:
      "Honest label: This is a personal template build using stock photography — not a paid client project. The template's own reservation page is currently a static mockup UI.",
    bullets: [
      "Pages: Home, /menu (5-spread book layout), /gallery, /reservation",
      "Built for fast scanning with high-contrast cream-on-obsidian editorial hierarchy",
      "Paired with the local booking → confirmation simulation further down this page",
    ],
    externalUrl: "https://luxury-restaurant-template-peach.vercel.app",
    externalLabel: "Open live template ↗",
  },
  athlete: {
    kicker: "Unofficial personal concept · Live site",
    title: "Athlete Portfolio Concept (Virat Kohli)",
    summary:
      "A personal editorial design study exploring scroll-paced storytelling, bold condensed display type, and a structured multi-era career ledger.",
    disclosure:
      "Honest label: Unofficial personal concept. Not client work, not affiliated with, and not endorsed by Virat Kohli or any depicted teams, sponsors, or brands.",
    bullets: [
      "Pages: Home narrative, /career (6-era timeline ledger), /off-field venture index",
      "Shown using the clean typographic /career page screenshot on Rank Large",
      "Demonstrates motion pacing and dark/light editorial transitions",
    ],
    externalUrl: "https://virat-kohli-portfolio-two.vercel.app",
    externalLabel: "Open live concept ↗",
  },
  booking: {
    kicker: "Interactive concept · Simulation only",
    title: "Website → Booking → Confirmation Flow",
    summary:
      "An illustrative workflow showing how a restaurant website connects directly to request validation, session logging, a guest confirmation receipt, and a staff alert.",
    disclosure:
      "Honest label: Runs strictly inside your browser tab. No table database, email server, or SMS gateway is connected.",
    bullets: [
      "Interactive form with accessible labels and inline validation",
      "Live local JSON payload preview matching what a webhook would carry",
      "Instant previews of both the guest email and restaurant host ping",
    ],
    anchorUrl: "#demo",
    anchorLabel: "Jump to live simulation ↓",
  },
  "rouge-res": {
    kicker: "Template UI screen · Mockup",
    title: "ROUGE Reservation Interface",
    summary:
      "The styled front-end reservation screen inside the ROUGE template showing guests, date, and time rows ready to connect to a real scheduling engine.",
    disclosure:
      "Honest label: Static layout screen on the live template. No reservation submissions are processed on that URL.",
    bullets: [
      "Consistent typography and visual restraint carried from the main site",
      "Designed to map cleanly onto Cal.com or custom booking APIs when authorized",
    ],
    externalUrl: "https://luxury-restaurant-template-peach.vercel.app/reservation",
    externalLabel: "View reservation UI ↗",
  },
  "seo-system": {
    kicker: "Capability blueprint · Concept card",
    title: "Search & Speed Blueprint",
    summary:
      "A placeholder concept card highlighting the technical SEO fundamentals Rank Large applies to websites: semantic structure, honest metadata, image sizing, and accessibility.",
    disclosure:
      "Honest label: Illustrative capability card — not a client audit, ranking case study, or guaranteed outcome.",
    bullets: [
      "Single H1 hierarchy, descriptive links, and valid structured data",
      "Responsive image srcset/sizes with explicit dimensions to prevent layout shift",
      "No keyword stuffing or unrealistic #1 ranking promises",
    ],
    anchorUrl: "#services",
    anchorLabel: "See SEO foundations ↓",
  },
};

function initProjectDialog() {
  const dialog = document.getElementById("project-dialog");
  if (!dialog) return;

  const kicker = document.getElementById("dialog-kicker");
  const title = document.getElementById("dialog-title");
  const summary = document.getElementById("dialog-summary");
  const disclosure = document.getElementById("dialog-disclosure");
  const bullets = document.getElementById("dialog-bullets");
  const extLink = document.getElementById("dialog-external-link");
  const anchorLink = document.getElementById("dialog-anchor-link");

  let lastTrigger = null;

  document.querySelectorAll("[data-open-detail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = PROJECT_DETAILS[btn.dataset.openDetail];
      if (!data) return;

      lastTrigger = btn;
      kicker.textContent = data.kicker;
      title.textContent = data.title;
      summary.textContent = data.summary;
      disclosure.textContent = data.disclosure;
      bullets.innerHTML = "";
      data.bullets.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        bullets.appendChild(li);
      });

      if (data.externalUrl) {
        extLink.href = data.externalUrl;
        extLink.textContent = data.externalLabel;
        extLink.hidden = false;
      } else {
        extLink.hidden = true;
      }

      if (data.anchorUrl) {
        anchorLink.href = data.anchorUrl;
        anchorLink.textContent = data.anchorLabel;
        anchorLink.hidden = false;
      } else {
        anchorLink.hidden = true;
      }

      dialog.showModal();
    });
  });

  anchorLink?.addEventListener("click", () => dialog.close());

  // Fallback light-dismiss for browsers without native closedby="any"
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) dialog.close();
    }
  });

  dialog.addEventListener("close", () => {
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   4. Coherent Scroll-Driven Choreography & Accessible Curved Spatial Carousel
      Beat 01 (0.00–0.24): Narrow strip -> expanded dark stage (type clears)
      Beat 02 (0.24–0.54): Central laptop pulls back -> Off/Mode 9-tile montage
      Beat 03 (0.54–0.80): Montage -> Psychoactive curved 3D arc (zoom out)
      Beat 04 (0.80–1.00): Zoom into the currently selected project
   -------------------------------------------------------------------------- */
function initShowcase() {
  const section = document.getElementById("showcase");
  const track = document.getElementById("showcase-track");
  const montageLayer = document.getElementById("montage-layer");
  const montageCenter = document.getElementById("montage-center");
  const outerTiles = Array.from(document.querySelectorAll(".montage-tile:not(.montage-center)"));
  const flankLeft = document.querySelector(".flank-left");
  const flankRight = document.querySelector(".flank-right");
  const spatialLayer = document.getElementById("spatial-layer");
  const spatialTrack = document.getElementById("spatial-track");
  const slides = Array.from(document.querySelectorAll(".spatial-card"));
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const markerBtns = Array.from(document.querySelectorAll(".marker-btn"));
  const zoomToggle = document.getElementById("spatial-zoom-toggle");
  const zoomLabel = zoomToggle?.querySelector(".zoom-label");
  const statusRegion = document.getElementById("carousel-status");
  const progressFill = document.getElementById("stage-progress-fill");
  const phaseLabel = document.getElementById("stage-phase-label");
  const stepBtns = Array.from(document.querySelectorAll(".stage-step-btn"));

  if (!section || !track || !spatialTrack || slides.length === 0) return;

  const SLIDE_COUNT = slides.length;
  const SLIDE_TITLES = [
    "ROUGE Dining Template",
    "Athlete Portfolio Concept",
    "Website to Booking Flow",
    "Reservation UI Layer",
    "Search and Speed Blueprint",
  ];

  // Radial offsets for Off/Mode 8 outer tiles emerging around the center tile
  const TILE_OFFSETS = {
    tl: { x: -34, y: -26 },
    tc: { x: 0, y: -34 },
    tr: { x: 34, y: -26 },
    ml: { x: -42, y: 0 },
    mr: { x: 42, y: 0 },
    bl: { x: -34, y: 26 },
    bc: { x: 0, y: 34 },
    br: { x: 34, y: 26 },
  };

  let activeIndex = 0;
  let announcedIndex = 0;
  let visualSlide = 0;
  let scrollProgress = 0;
  let manualZoom = null; // null = follow scroll; true = zoomed out set; false = focus selected
  let currentZoomOut = 1; // 1 = full curved set, 0 = zoomed into selected project
  let animRaf = null;
  let lastPhaseIdx = -1;
  let settleTimer = null;

  const isChoreoActive = () => isDesktopStage.matches && !prefersReducedMotion.matches;

  const wrapDelta = (index, center, count) => {
    let d = index - center;
    while (d > count / 2) d -= count;
    while (d < -count / 2) d += count;
    return d;
  };

  const syncMarkersAndStatus = (idx, shouldAnnounce = true) => {
    markerBtns.forEach((btn, i) => {
      if (i === idx) {
        btn.setAttribute("aria-current", "true");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
    if (shouldAnnounce && statusRegion && idx !== announcedIndex) {
      announcedIndex = idx;
      statusRegion.textContent = `Slide ${idx + 1} of ${SLIDE_COUNT}: ${SLIDE_TITLES[idx]}`;
    }
  };

  const clearInlineChoreoStyles = () => {
    [flankLeft, flankRight, montageLayer, montageCenter, spatialLayer, progressFill, ...outerTiles, ...slides].forEach(
      (el) => {
        if (!el) return;
        el.style.transform = "";
        el.style.opacity = "";
        el.style.clipPath = "";
        el.style.pointerEvents = "";
        el.style.zIndex = "";
      }
    );
    if (progressFill) progressFill.style.transform = "scaleX(1)";
    if (phaseLabel) phaseLabel.textContent = "Overview — Static accessible sequence";
  };

  const updateZoomButtonUI = (isZoomedOut) => {
    if (!zoomToggle || !zoomLabel) return;
    zoomToggle.setAttribute("aria-pressed", String(isZoomedOut));
    zoomLabel.textContent = isZoomedOut ? "Focus selected" : "Zoom out set";
  };

  const renderChoreo = () => {
    if (!isChoreoActive()) return;

    const p = scrollProgress;

    // Update top progress hairline
    if (progressFill) {
      progressFill.style.transform = `scaleX(${p.toFixed(4)})`;
    }

    // Update chapter HUD button state + readout label only on change
    let phaseIdx = 0;
    let phaseText = "01 / 04 — Expanding strip into stage";
    if (p >= 0.78) {
      phaseIdx = 3;
      phaseText = "04 / 04 — Focused on selected project";
    } else if (p >= 0.52) {
      phaseIdx = 2;
      phaseText = "03 / 04 — Spatial curved set (zoom out)";
    } else if (p >= 0.24) {
      phaseIdx = 1;
      phaseText = "02 / 04 — Pulling back into montage";
    }
    if (phaseIdx !== lastPhaseIdx) {
      lastPhaseIdx = phaseIdx;
      if (phaseLabel) phaseLabel.textContent = phaseText;
      stepBtns.forEach((btn, i) => {
        if (i === phaseIdx) btn.setAttribute("aria-current", "step");
        else btn.removeAttribute("aria-current");
      });
    }

    // Beat 01: Flanking type clears outward as stage opens
    const tExpand = easeInOutCubic(range(p, 0.02, 0.24));
    if (flankLeft && flankRight) {
      const flankOpacity = lerp(0.9, 0, easeOutCubic(range(p, 0.04, 0.22)));
      const flankShift = lerp(0, 26, tExpand);
      flankLeft.style.transform = `translate3d(-${flankShift.toFixed(2)}vw, 0, 0)`;
      flankLeft.style.opacity = flankOpacity.toFixed(3);
      flankRight.style.transform = `translate3d(${flankShift.toFixed(2)}vw, 0, 0)`;
      flankRight.style.opacity = flankOpacity.toFixed(3);
    }

    // Beat 02: Montage layer visibility (fades cleanly out as spatial curved set arrives)
    const montageExit = easeInOutCubic(range(p, 0.50, 0.62));
    const montageScale = lerp(1, 0.90, montageExit);
    const montageOpacity = lerp(1, 0, montageExit);
    if (montageLayer) {
      montageLayer.style.opacity = montageOpacity.toFixed(3);
      montageLayer.style.transform = `scale(${montageScale.toFixed(4)})`;
      montageLayer.style.pointerEvents = montageOpacity > 0.35 ? "auto" : "none";
    }

    // Central laptop starts narrow/clipped like an expanding strip, grows large, then pulls back into center tile
    if (montageCenter) {
      const tPullBack = easeInOutCubic(range(p, 0.24, 0.46));
      const startScale = lerp(1.12, 1.56, tExpand);
      const centerScale = p < 0.24 ? startScale : lerp(1.56, 1.0, tPullBack);
      const clipTop = lerp(12, 0, tExpand);
      montageCenter.style.transform = `translate3d(0, 0, 0) scale(${centerScale.toFixed(4)})`;
      montageCenter.style.clipPath =
        clipTop > 0.1 ? `inset(${clipTop.toFixed(2)}% 0% ${clipTop.toFixed(2)}% 0% round 10px)` : "none";
    }

    // Surrounding 8 Off/Mode tiles glide into place symmetrically during Beat 02
    outerTiles.forEach((tile, idx) => {
      const key = tile.dataset.tile;
      const offset = TILE_OFFSETS[key] || { x: 0, y: 20 };
      const stagger = idx * 0.015;
      const tTile = easeOutCubic(range(p, 0.27 + stagger, 0.46 + stagger * 0.6));
      const tx = lerp(offset.x, 0, tTile);
      const ty = lerp(offset.y, 0, tTile);
      const ts = lerp(0.88, 1, tTile);
      tile.style.opacity = tTile.toFixed(3);
      tile.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${ts.toFixed(4)})`;
    });

    // Beat 03 -> 04: Spatial curved 3D carousel
    const spatialEnter = easeInOutCubic(range(p, 0.51, 0.63));
    if (spatialLayer) {
      spatialLayer.style.opacity = spatialEnter.toFixed(3);
      spatialLayer.style.transform = `translate3d(0, ${lerp(28, 0, spatialEnter).toFixed(1)}px, 0)`;
      spatialLayer.style.pointerEvents = spatialEnter > 0.35 ? "auto" : "none";
    }

    // Zoom factor: 1 = zoomed out showing all 5 curved in space; 0 = zoomed into selected project
    const scrollZoomOut = 1 - easeInOutCubic(range(p, 0.78, 0.94));
    const targetZoomOut = manualZoom === null ? scrollZoomOut : manualZoom ? 1 : 0;
    currentZoomOut = lerp(currentZoomOut, targetZoomOut, 0.18);
    visualSlide = lerp(visualSlide, activeIndex, 0.16);

    const vw = window.innerWidth;
    const baseSpacing = clamp(vw * 0.24, 210, 325);

    slides.forEach((card, i) => {
      const d = wrapDelta(i, visualSlide, SLIDE_COUNT);
      const absD = Math.abs(d);

      // Zoomed-out curved arc coordinates
      const arcX = d * baseSpacing;
      const arcY = absD * absD * 14;
      const arcZ = -absD * 155;
      const arcRotY = clamp(-d * 20, -40, 40);
      const arcScale = clamp(0.86 - absD * 0.08, 0.56, 0.88);
      const arcOpacity = clamp(1 - absD * 0.18, 0.34, 1);

      // Zoomed-in focus coordinates (selected project centered large)
      const focX = d * clamp(vw * 0.38, 360, 520);
      const focY = absD * 16;
      const focZ = absD < 0.25 ? 45 : -absD * 260;
      const focRotY = clamp(-d * 14, -28, 28);
      const focScale = absD < 0.35 ? lerp(1.06, 0.88, absD / 0.35) : clamp(0.76 - absD * 0.08, 0.52, 0.76);
      const focOpacity = absD < 0.35 ? 1 : clamp(0.32 - (absD - 1) * 0.12, 0.10, 0.32);

      const x = lerp(focX, arcX, currentZoomOut);
      const y = lerp(focY, arcY, currentZoomOut);
      const z = lerp(focZ, arcZ, currentZoomOut);
      const rotY = lerp(focRotY, arcRotY, currentZoomOut);
      const sc = lerp(focScale, arcScale, currentZoomOut);
      const op = lerp(focOpacity, arcOpacity, currentZoomOut);

      card.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      card.style.opacity = op.toFixed(3);
      card.style.zIndex = String(Math.round(50 - absD * 10));
    });

    const zoomOutNow = currentZoomOut > 0.5;
    updateZoomButtonUI(zoomOutNow);

    // Continue rAF smoothing only until values settle
    if (Math.abs(visualSlide - activeIndex) > 0.002 || Math.abs(currentZoomOut - targetZoomOut) > 0.002) {
      animRaf = requestAnimationFrame(renderChoreo);
    } else {
      visualSlide = activeIndex;
      currentZoomOut = targetZoomOut;
      animRaf = null;
    }
  };

  const kickRender = () => {
    if (!isChoreoActive()) return;
    if (!animRaf) animRaf = requestAnimationFrame(renderChoreo);
  };

  const readScrollProgress = () => {
    const rect = track.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    scrollProgress = clamp(-rect.top / scrollable, 0, 1);
    // Once user scrolls strongly away from manual override zone, release manualZoom back to natural scroll
    if (scrollProgress < 0.45 && manualZoom !== null) {
      manualZoom = null;
    }
    kickRender();
  };

  const scrollToSlideNative = (idx) => {
    const targetCard = slides[idx];
    if (!targetCard) return;
    const offset = targetCard.offsetLeft - (spatialTrack.clientWidth - targetCard.offsetWidth) / 2;
    spatialTrack.scrollTo({
      left: offset,
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  };

  const selectSlide = (idx) => {
    const nextIdx = (idx + SLIDE_COUNT) % SLIDE_COUNT;
    activeIndex = nextIdx;
    syncMarkersAndStatus(nextIdx, true);
    if (isChoreoActive()) {
      kickRender();
    } else {
      scrollToSlideNative(nextIdx);
    }
  };

  // Previous / Next controls (loop cleanly)
  prevBtn?.addEventListener("click", () => selectSlide(activeIndex - 1));
  nextBtn?.addEventListener("click", () => selectSlide(activeIndex + 1));

  // Direct slide marker buttons
  markerBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = Number(btn.dataset.slideTo);
      if (!Number.isNaN(target)) selectSlide(target);
    });
  });

  // Clicking a side card in the curved desktop arc selects it smoothly
  slides.forEach((card, i) => {
    card.addEventListener("click", (event) => {
      if (!isChoreoActive()) return;
      if (event.target.closest("a, button")) return;
      if (i !== activeIndex) {
        selectSlide(i);
      } else {
        manualZoom = manualZoom === null ? false : !manualZoom;
        kickRender();
      }
    });
  });

  // Manual Zoom Out Set / Focus Selected toggle
  zoomToggle?.addEventListener("click", () => {
    if (isChoreoActive()) {
      const currentlyZoomedOut = currentZoomOut > 0.5;
      manualZoom = !currentlyZoomedOut;
      kickRender();
    } else {
      // Static/mobile: toggle subtle compact multi-card overview class
      const pressed = zoomToggle.getAttribute("aria-pressed") === "true";
      const next = !pressed;
      spatialLayer?.classList.toggle("is-grid-overview", next);
      updateZoomButtonUI(next);
    }
  });

  // Keyboard ArrowLeft / ArrowRight when focused inside carousel (never hijack buttons/links/inputs)
  spatialLayer?.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (event.target.closest("a, button, input, select, textarea")) return;
    event.preventDefault();
    selectSlide(event.key === "ArrowRight" ? activeIndex + 1 : activeIndex - 1);
  });

  // Chapter Jump Buttons (scroll directly to sequence beat)
  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetP = Number(btn.dataset.jump);
      if (!isChoreoActive() || Number.isNaN(targetP)) {
        if (targetP >= 0.6) spatialLayer?.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
        else montageLayer?.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
        return;
      }
      manualZoom = null;
      const top = window.scrollY + track.getBoundingClientRect().top;
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      window.scrollTo({
        top: top + targetP * scrollable,
        behavior: "smooth",
      });
    });
  });

  // Native scroll-snap tracking when NOT in desktop choreographed mode
  const syncFromNativeScroll = () => {
    if (isChoreoActive()) return;
    const center = spatialTrack.scrollLeft + spatialTrack.clientWidth / 2;
    let nearest = 0;
    let minDist = Infinity;
    slides.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < minDist) {
        minDist = dist;
        nearest = i;
      }
    });
    if (nearest !== activeIndex) {
      activeIndex = nearest;
      syncMarkersAndStatus(nearest, true);
    }
  };

  if ("onscrollend" in window) {
    spatialTrack.addEventListener("scrollend", syncFromNativeScroll, { passive: true });
  } else {
    spatialTrack.addEventListener(
      "scroll",
      () => {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(syncFromNativeScroll, 140);
      },
      { passive: true }
    );
  }

  // Mode setup & dynamic resize/reduced-motion switching
  const applyMode = () => {
    if (isChoreoActive()) {
      section.classList.add("is-choreographed");
      spatialLayer?.classList.remove("is-grid-overview");
      readScrollProgress();
      renderChoreo();
    } else {
      section.classList.remove("is-choreographed");
      if (animRaf) {
        cancelAnimationFrame(animRaf);
        animRaf = null;
      }
      clearInlineChoreoStyles();
      updateZoomButtonUI(false);
    }
  };

  window.addEventListener("scroll", readScrollProgress, { passive: true });
  window.addEventListener("resize", () => {
    if (isChoreoActive()) readScrollProgress();
  }, { passive: true });

  isDesktopStage.addEventListener("change", applyMode);
  prefersReducedMotion.addEventListener("change", applyMode);

  syncMarkersAndStatus(0, false);
  applyMode();
}

/* --------------------------------------------------------------------------
   5. Services Interactive Micro-Visuals
   -------------------------------------------------------------------------- */
function initServiceVisuals() {
  // 01: Websites desktop/mobile viewport toggle
  const browser = document.getElementById("viz-browser");
  const segBtns = Array.from(document.querySelectorAll("[data-view-mode]"));
  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.viewMode;
      if (browser) browser.dataset.mode = mode;
      segBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    });
  });

  // 02: Automation pipeline sample trace
  const runTraceBtn = document.getElementById("run-trace-btn");
  const pipeSteps = Array.from(document.querySelectorAll(".pipe-step"));
  const pipeConnectors = Array.from(document.querySelectorAll(".pipe-connector"));
  const traceCaption = document.getElementById("trace-caption");
  let traceTimers = [];

  const clearTrace = () => {
    traceTimers.forEach((id) => clearTimeout(id));
    traceTimers = [];
    pipeSteps.forEach((s) => s.classList.remove("is-active"));
    pipeConnectors.forEach((c) => c.classList.remove("is-pulsing"));
  };

  // Start with step 1 highlighted so diagram immediately reads as alive yet calm
  pipeSteps[0]?.classList.add("is-active");

  runTraceBtn?.addEventListener("click", () => {
    clearTrace();
    const instant = prefersReducedMotion.matches;
    if (traceCaption) traceCaption.textContent = "Running sample local trace...";

    pipeSteps.forEach((step, idx) => {
      const delay = instant ? 0 : idx * 360;
      const t = setTimeout(() => {
        step.classList.add("is-active");
        if (pipeConnectors[idx]) pipeConnectors[idx].classList.add("is-pulsing");
        if (idx === pipeSteps.length - 1 && traceCaption) {
          traceCaption.textContent = "Sample trace finished locally — no external tools triggered.";
        }
      }, delay);
      traceTimers.push(t);
    });
  });

  // 03: SEO checklist replay (all checked initially so no info is hidden)
  const seoBtn = document.getElementById("toggle-seo-btn");
  const seoChecks = Array.from(document.querySelectorAll(".seo-check"));
  let seoTimers = [];

  seoChecks.forEach((item) => item.classList.add("is-checked"));

  seoBtn?.addEventListener("click", () => {
    seoTimers.forEach((id) => clearTimeout(id));
    seoTimers = [];
    if (prefersReducedMotion.matches) {
      seoChecks.forEach((item) => item.classList.add("is-checked"));
      return;
    }
    seoChecks.forEach((item) => item.classList.remove("is-checked"));
    seoChecks.forEach((item, idx) => {
      seoTimers.push(
        setTimeout(() => {
          item.classList.add("is-checked");
        }, 160 + idx * 240)
      );
    });
  });
}

/* --------------------------------------------------------------------------
   6. Interactive Concept Demo: Restaurant Website -> Booking -> Notification
   -------------------------------------------------------------------------- */
function initBookingSimulation() {
  const form = document.getElementById("sim-form");
  const resetBtn = document.getElementById("sim-reset");
  const errorBox = document.getElementById("sim-error");
  const runBadge = document.getElementById("sim-run-badge");
  const payloadEl = document.getElementById("sim-payload");
  const simSteps = Array.from(document.querySelectorAll(".sim-step"));

  const outGuest = document.getElementById("out-guest");
  const outGuestState = document.getElementById("out-guest-state");
  const outGuestSubject = document.getElementById("out-guest-subject");
  const outGuestBody = document.getElementById("out-guest-body");

  const outStaff = document.getElementById("out-staff");
  const outStaffState = document.getElementById("out-staff-state");
  const outStaffSubject = document.getElementById("out-staff-subject");
  const outStaffBody = document.getElementById("out-staff-body");

  if (!form) return;

  let timers = [];
  let simCounter = 401;

  const clearTimers = () => {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  };

  const resetView = () => {
    clearTimers();
    errorBox.hidden = true;
    errorBox.textContent = "";
    runBadge.textContent = "Idle";
    simSteps.forEach((s) => s.classList.remove("is-done"));
    payloadEl.textContent = JSON.stringify(
      {
        mode: "simulation",
        restaurant: "ROUGE (template)",
        status: "awaiting_submit",
      },
      null,
      2
    );
    outGuest.classList.remove("is-ready");
    outStaff.classList.remove("is-ready");
    outGuestState.textContent = "Waiting";
    outStaffState.textContent = "Waiting";
    outGuestSubject.textContent = "Submit the form to preview the guest confirmation.";
    outGuestBody.textContent = "In a real build, this fires automatically after the request is validated and logged.";
    outStaffSubject.textContent = "Staff alert preview appears here.";
    outStaffBody.textContent = "Helps hosts see party size, time, and special notes right away without checking a separate inbox.";
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearTimers();
    errorBox.hidden = true;

    const guests = form.elements.guests.value;
    const time = form.elements.time.value;
    const date = form.elements.date.value;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();

    if (!date) {
      errorBox.textContent = "Please choose an illustrative date to run the simulation.";
      errorBox.hidden = false;
      form.elements.date.focus();
      return;
    }
    if (!name) {
      errorBox.textContent = "Please enter a demo guest name.";
      errorBox.hidden = false;
      form.elements.name.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorBox.textContent = "Please enter a valid demo email format (nothing will be sent).";
      errorBox.hidden = false;
      form.elements.email.focus();
      return;
    }

    simSteps.forEach((s) => s.classList.remove("is-done"));
    outGuest.classList.remove("is-ready");
    outStaff.classList.remove("is-ready");
    runBadge.textContent = "Running";

    const refId = `SIM-DEMO-${simCounter++}`;
    const payload = {
      mode: "simulation_only",
      reference: refId,
      restaurant: "ROUGE (template concept)",
      guests: Number(guests),
      date,
      time,
      guestName: name,
      contactPreview: email,
      emailSent: false,
      smsSent: false,
    };

    const delayUnit = prefersReducedMotion.matches ? 0 : 280;

    timers.push(
      setTimeout(() => {
        simSteps[0]?.classList.add("is-done");
      }, delayUnit * 0.4)
    );
    timers.push(
      setTimeout(() => {
        simSteps[1]?.classList.add("is-done");
      }, delayUnit * 1.4)
    );
    timers.push(
      setTimeout(() => {
        simSteps[2]?.classList.add("is-done");
        payloadEl.textContent = JSON.stringify(payload, null, 2);
      }, delayUnit * 2.4)
    );
    timers.push(
      setTimeout(() => {
        simSteps[3]?.classList.add("is-done");
        runBadge.textContent = "Simulated";

        outGuest.classList.add("is-ready");
        outGuestState.textContent = "Preview only";
        outGuestSubject.textContent = `Request received (Ref ${refId}) — ${guests} guests, ${date}`;
        outGuestBody.textContent = `Hi ${name}, this preview shows the confirmation email that would be sent to ${email} for ${time} once a live booking backend is connected. No real table has been reserved.`;

        outStaff.classList.add("is-ready");
        outStaffState.textContent = "Preview only";
        outStaffSubject.textContent = `New sample inquiry: ${guests} guests at ${time}`;
        outStaffBody.textContent = `${name} · ${date} · ${email} · Ref ${refId}. In production, this alert routes to the host desk, Slack, or inbox you authorize.`;
      }, delayUnit * 3.4)
    );
  });

  resetBtn?.addEventListener("click", resetView);
}

/* --------------------------------------------------------------------------
   7. Original Restrained Pixelated Border Matrix around Cal.com Frame
   -------------------------------------------------------------------------- */
function initPixelBorder() {
  const field = document.getElementById("pixel-border-field");
  if (!field) return;

  // Deterministic pseudo-random generator for clean balanced aesthetic
  let seed = 4207;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const frag = document.createDocumentFragment();
  const cell = 16;

  // Distribute subtle monochrome pixel clusters around the perimeter edges only
  const clusters = [
    // top edge
    ...Array.from({ length: 24 }, (_, i) => ({
      left: `${(i * 4.2 + rand() * 2).toFixed(2)}%`,
      top: `${Math.floor(rand() * 3) * cell}px`,
      o: (0.06 + rand() * 0.22).toFixed(2),
      pulse: rand() > 0.65,
    })),
    // bottom edge
    ...Array.from({ length: 24 }, (_, i) => ({
      left: `${(i * 4.2 + rand() * 2).toFixed(2)}%`,
      bottom: `${Math.floor(rand() * 3) * cell}px`,
      o: (0.06 + rand() * 0.20).toFixed(2),
      pulse: rand() > 0.65,
    })),
    // left edge
    ...Array.from({ length: 14 }, (_, i) => ({
      top: `${(i * 7 + rand() * 3).toFixed(2)}%`,
      left: `${Math.floor(rand() * 2) * cell}px`,
      o: (0.08 + rand() * 0.24).toFixed(2),
      pulse: rand() > 0.68,
    })),
    // right edge
    ...Array.from({ length: 14 }, (_, i) => ({
      top: `${(i * 7 + rand() * 3).toFixed(2)}%`,
      right: `${Math.floor(rand() * 2) * cell}px`,
      o: (0.08 + rand() * 0.24).toFixed(2),
      pulse: rand() > 0.68,
    })),
  ];

  clusters.forEach((c) => {
    const px = document.createElement("span");
    px.className = c.pulse ? "px-block is-soft-pulse" : "px-block";
    if (c.left !== undefined) px.style.left = c.left;
    if (c.right !== undefined) px.style.right = c.right;
    if (c.top !== undefined) px.style.top = c.top;
    if (c.bottom !== undefined) px.style.bottom = c.bottom;
    px.style.setProperty("--px-o", c.o);
    if (c.pulse) px.style.setProperty("--px-d", `${(3.8 + rand() * 3.8).toFixed(2)}s`);
    frag.appendChild(px);
  });

  field.appendChild(frag);
}

/* --------------------------------------------------------------------------
   8. Cal.com Conditional Scheduler Mount (never invents a link or fake times)
   -------------------------------------------------------------------------- */
function initBookingScheduler() {
  const cfg = window.RANK_LARGE_CONFIG || {};
  const rawLink = typeof cfg.calLink === "string" ? cfg.calLink.trim().replace(/^\/+|\/+$/g, "") : "";
  const baseUrl = typeof cfg.calBaseUrl === "string" && cfg.calBaseUrl.startsWith("https://")
    ? cfg.calBaseUrl.replace(/\/+$/, "")
    : "https://cal.com";

  // Accept only strict Cal.com slug path like "your-handle/30min"
  const isValidSlug = /^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(rawLink);

  const statusWrap = document.getElementById("scheduler-status");
  const statusText = document.getElementById("scheduler-status-text");
  const embedContainer = document.getElementById("cal-embed-container");
  const fallback = document.getElementById("cal-fallback");
  const copyBtn = document.getElementById("copy-cal-config-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  if (isValidSlug && embedContainer && fallback) {
    const directUrl = `${baseUrl}/${rawLink}`;
    const embedUrl = `${directUrl}?embed=true&layout=month_view`;

    const iframe = document.createElement("iframe");
    iframe.src = embedUrl;
    iframe.title = "Book a free 30-minute intro call with Rank Large via Cal.com";
    iframe.loading = "lazy";
    iframe.setAttribute("allow", "fullscreen");

    const footerBar = document.createElement("div");
    footerBar.className = "cal-embed-footer";
    footerBar.innerHTML = `<span>Scheduler powered by Cal.com.</span>`;

    const ext = document.createElement("a");
    ext.href = directUrl;
    ext.target = "_blank";
    ext.rel = "noopener noreferrer";
    ext.className = "text-link";
    ext.textContent = "Open scheduler in a new tab ↗";
    footerBar.appendChild(ext);

    embedContainer.innerHTML = "";
    embedContainer.appendChild(iframe);
    embedContainer.appendChild(footerBar);
    embedContainer.hidden = false;
    fallback.hidden = true;

    statusWrap?.classList.add("is-live");
    if (statusText) statusText.textContent = "Live scheduler connected";
  }

  copyBtn?.addEventListener("click", async () => {
    const snippet = [
      "Rank Large Cal.com setup:",
      '1. Open config.js in the project root.',
      '2. Set calLink to your verified Cal.com event path (e.g. "your-handle/30min").',
      "3. Reload index.html to mount the live accessible Cal.com scheduler.",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(snippet);
      if (copyFeedback) copyFeedback.textContent = "Setup steps copied to clipboard.";
    } catch {
      if (copyFeedback) copyFeedback.textContent = "Open config.js and set calLink to your verified Cal.com slug.";
    }
  });
}

/* --------------------------------------------------------------------------
   9. Subtle Active Section Sync in Primary Navigation
   -------------------------------------------------------------------------- */
function initActiveNav() {
  const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
  if (!navLinks.length || !("IntersectionObserver" in window)) return;

  const map = new Map();
  navLinks.forEach((link) => {
    const id = link.getAttribute("href")?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target) map.set(target, link);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) => l.removeAttribute("aria-current"));
        map.get(entry.target)?.setAttribute("aria-current", "true");
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
  );

  map.forEach((_, sectionEl) => observer.observe(sectionEl));
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
initHeader();
initMarqueeToggle();
initProjectDialog();
initShowcase();
initServiceVisuals();
initBookingSimulation();
initPixelBorder();
initBookingScheduler();
initActiveNav();
