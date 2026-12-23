import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLenis } from "../SmoothScroll/SmoothScroll";
import styles from "./Navigation.module.scss";

const links = [
  { id: "story", label: "The artist" },
  { id: "journey", label: "The journey" },
  { id: "music", label: "The music" },
  { id: "culture", label: "The reach" },
  { id: "end", label: "Follow" },
] as const;

/**
 * Deliberately small: a wordmark, a progress line and one index button.
 * The index is a full-screen overlay so the page itself stays uninterrupted.
 */
export function Navigation() {
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("top");
  const progressRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef("top");

  // Progress line and current section, without re-rendering on every scroll tick.
  useEffect(() => {
    if (!lenis) return;
    const ids = ["top", ...links.map((l) => l.id)];
    const update = () => {
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${lenis.progress || 0})`;
      let current = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.5) current = id;
      }
      if (current !== activeRef.current) {
        activeRef.current = current;
        setActive(current);
      }
    };
    update();
    return lenis.on("scroll", update);
  }, [lenis]);

  const close = useCallback(() => {
    setOpen(false);
    lenis?.start();
    toggleRef.current?.focus();
  }, [lenis]);

  const go = useCallback(
    (id: string) => {
      setOpen(false);
      lenis?.start();
      const el = document.getElementById(id);
      if (!el) return;
      // Let the overlay finish closing, then travel.
      window.setTimeout(() => {
        if (lenis) lenis.scrollTo(id === "top" ? 0 : el, { duration: 2.2, offset: 0 });
        else el.scrollIntoView();
      }, 160);
    },
    [lenis]
  );

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const first = overlayRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const focusables = [
          toggleRef.current,
          ...Array.from(overlayRef.current?.querySelectorAll<HTMLElement>("a,button") ?? []),
        ].filter(Boolean) as HTMLElement[];
        const i = focusables.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          focusables[focusables.length - 1].focus();
        } else if (!e.shiftKey && i === focusables.length - 1) {
          e.preventDefault();
          focusables[0].focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis, close]);

  return (
    <>
      <div className={styles.progress} aria-hidden="true">
        <div ref={progressRef} className={styles.bar} />
      </div>

      <header className={styles.header}>
        <a
          href="#top"
          className={[styles.mark, active === "top" ? styles.markHidden : ""].join(" ")}
          onClick={(e) => {
            e.preventDefault();
            go("top");
          }}
          aria-label="Wizkid, back to the start"
        >
          Wizkid
        </a>
        <button
          ref={toggleRef}
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-index"
          onClick={() => (open ? close() : setOpen(true))}
        >
          <span>{open ? "Close" : "Index"}</span>
          {open ? <X size={18} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={18} strokeWidth={1.75} aria-hidden="true" />}
        </button>
      </header>

      <div
        id="site-index"
        ref={overlayRef}
        className={[styles.overlay, open ? styles.open : ""].join(" ")}
        role="dialog"
        aria-modal="true"
        aria-label="Index"
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Sections">
          <ul>
            {links.map((l, i) => (
              <li key={l.id} style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? "location" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.id);
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
