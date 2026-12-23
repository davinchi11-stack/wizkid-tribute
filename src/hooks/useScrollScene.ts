import { useLayoutEffect, type RefObject } from "react";
import { gsap, MEDIA } from "../lib/gsap";

export interface SceneEnv {
  /** Scope element: pass to selectors so queries stay inside the section. */
  scope: HTMLElement;
  desktop: boolean;
  mobile: boolean;
}

/**
 * Runs `setup` inside gsap.matchMedia so each section gets a dedicated
 * desktop / mobile animation strategy. Nothing runs when the visitor
 * prefers reduced motion, so the static stacked layout is what they see.
 * Everything created inside is reverted on unmount or breakpoint change.
 */
export function useScrollScene(
  scopeRef: RefObject<HTMLElement | null>,
  setup: (env: SceneEnv) => void | (() => void)
) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    const mm = gsap.matchMedia(scope);
    mm.add({ desktop: MEDIA.desktop, mobile: MEDIA.mobile }, (ctx) => {
      const { desktop } = ctx.conditions as { desktop: boolean; mobile: boolean };
      return setup({ scope, desktop, mobile: !desktop });
    });
    return () => mm.revert();
    // The setup closure only reads static data; run once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
