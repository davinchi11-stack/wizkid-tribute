import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText };

export const BREAKPOINT = 900;

export const MEDIA = {
  desktop: `(min-width: ${BREAKPOINT}px) and (prefers-reduced-motion: no-preference)`,
  mobile: `(max-width: ${BREAKPOINT - 1}px) and (prefers-reduced-motion: no-preference)`,
  motion: "(prefers-reduced-motion: no-preference)",
} as const;
