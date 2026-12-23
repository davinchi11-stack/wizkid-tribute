import type { ReactNode, Ref } from "react";

interface ScrollSectionProps {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}

/** Landmark wrapper: every scene is a labelled region the navigation can target. */
export function ScrollSection({ id, label, className, children, ref }: ScrollSectionProps) {
  return (
    <section id={id} aria-label={label} className={className} data-section ref={ref}>
      {children}
    </section>
  );
}
