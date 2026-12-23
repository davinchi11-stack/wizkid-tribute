import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap, MEDIA, SplitText } from "../../lib/gsap";

export type RevealVariant = "chars" | "words" | "lines" | "scrub";

interface TextRevealProps {
  as?: ElementType;
  variant?: RevealVariant;
  children: ReactNode;
  className?: string;
  /** ScrollTrigger start for one-shot reveals. */
  start?: string;
  delay?: number;
  id?: string;
}

/**
 * Masked SplitText reveals.
 * - chars / words / lines: rise out of a line mask once, when scrolled into view.
 * - scrub: words brighten one by one, tied directly to scroll progress.
 * Uses autoSplit so lines re-split correctly after font load and resize.
 */
export function TextReveal({
  as: Tag = "div",
  variant = "lines",
  children,
  className,
  start = "top 88%",
  delay = 0,
  id,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(MEDIA.motion, () => {
      SplitText.create(el, {
        type: variant === "chars" ? "lines,words,chars" : variant === "lines" ? "lines" : "lines,words",
        mask: variant === "scrub" ? undefined : "lines",
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
        maskClass: "split-mask",
        autoSplit: true,
        onSplit(self) {
          if (variant === "scrub") {
            return gsap.fromTo(
              self.words,
              { opacity: 0.14 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.12,
                scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 50%", scrub: true },
              }
            );
          }
          const targets = variant === "chars" ? self.chars : variant === "words" ? self.words : self.lines;
          return gsap.from(targets, {
            yPercent: 115,
            duration: variant === "lines" ? 1.1 : 0.95,
            ease: "power4.out",
            delay,
            stagger: variant === "chars" ? 0.035 : variant === "words" ? 0.07 : 0.1,
            scrollTrigger: { trigger: el, start, once: true },
          });
        },
      });
    });

    return () => mm.revert();
  }, [variant, start, delay]);

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
