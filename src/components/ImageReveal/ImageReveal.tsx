import { useLayoutEffect, useRef, type HTMLAttributes } from "react";
import { gsap, MEDIA } from "../../lib/gsap";
import styles from "./ImageReveal.module.scss";

type DataAttrs = { [K in `data-${string}`]?: string };

interface ImageRevealProps extends Omit<HTMLAttributes<HTMLDivElement>, "children">, DataAttrs {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Clip-path reveal when scrolled into view. */
  reveal?: boolean;
  /** Parallax travel in percent of the frame (0 = none). */
  parallax?: number;
  eager?: boolean;
  objectPosition?: string;
}

/**
 * One image treatment for the whole site: a clipped frame with an oversized image inside.
 * Optionally clip-reveals on entry and drifts with scroll. When both are off it is a plain
 * frame that a parent timeline can drive via its data attributes.
 */
export function ImageReveal({
  src,
  alt,
  width,
  height,
  reveal = false,
  parallax = 0,
  eager = false,
  objectPosition = "50% 50%",
  className,
  ...rest
}: ImageRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || (!reveal && !parallax)) return;
    const mm = gsap.matchMedia();
    mm.add(MEDIA.motion, () => {
      const zoom = wrap.querySelector("[data-zoom]");
      const img = wrap.querySelector("img");
      if (reveal) {
        gsap.fromTo(
          wrap,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: wrap, start: "top 88%", once: true },
          }
        );
        gsap.fromTo(
          zoom,
          { scale: 1.35 },
          {
            scale: 1,
            duration: 1.8,
            ease: "expo.out",
            scrollTrigger: { trigger: wrap, start: "top 88%", once: true },
          }
        );
      }
      if (parallax && img) {
        gsap.fromTo(
          img,
          { yPercent: -parallax },
          {
            yPercent: parallax,
            ease: "none",
            scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
    });
    return () => mm.revert();
  }, [reveal, parallax]);

  const bleed = parallax ? parallax * 2 : 0;

  return (
    <div ref={wrapRef} className={[styles.frame, className].filter(Boolean).join(" ")} {...rest}>
      <div className={styles.zoom} data-zoom>
        <img
          className={styles.img}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          style={{
            objectPosition,
            ...(bleed ? { top: `${-parallax}%`, height: `${100 + bleed}%` } : null),
          }}
        />
      </div>
    </div>
  );
}
