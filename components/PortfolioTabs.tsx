"use client";

import { useEffect, useRef, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";

const TABS = [
  { id: "work", label: "Flagships" },
  { id: "pcb", label: "PCB design" },
  { id: "projects", label: "Builds" },
  { id: "blogs", label: "Blogs" },
] as const;

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

const getHash = () => window.location.hash.slice(1);
const getServerHash = () => "work";

export default function PortfolioTabs({ panels }: { panels: ReactNode[] }) {
  const hash = useSyncExternalStore(subscribe, getHash, getServerHash);
  const active = TABS.some((tab) => tab.id === hash) ? hash : "work";
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!TABS.some((tab) => tab.id === hash)) return;
    // A linked panel may have been hidden when the browser first followed its hash.
    const frame = requestAnimationFrame(() => {
      document.getElementById("portfolio-tabs")?.scrollIntoView({ block: "start", behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  function select(index: number) {
    const next = TABS[index].id;
    if (getHash() === next) return;
    window.history.pushState(null, "", `#${next}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % TABS.length; break;
      case "ArrowLeft": next = (index + TABS.length - 1) % TABS.length; break;
      case "Home": next = 0; break;
      case "End": next = TABS.length - 1; break;
      default: return;
    }
    event.preventDefault();
    select(next);
    buttons.current[next]?.focus({ preventScroll: true });
  }

  return (
    <div className="portfolio-tabs" id="portfolio-tabs">
      <div className="portfolio-tablist" role="tablist" aria-label="Explore my work">
        {TABS.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => { buttons.current[index] = element; }}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={active === tab.id ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {TABS.map((tab, index) => (
        <div
          key={tab.id}
          id={`panel-${tab.id}`}
          className="portfolio-panel"
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          tabIndex={0}
          hidden={active !== tab.id}
        >
          {panels[index]}
        </div>
      ))}
      <noscript>
        <p>Browse the <Link href="/projects/">project archive</Link> and <Link href="/blogs/">blogs</Link> without JavaScript.</p>
      </noscript>
    </div>
  );
}
