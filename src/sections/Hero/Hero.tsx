import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap, SplitText } from "../../lib/gsap";
import { useScrollScene } from "../../hooks/useScrollScene";
import { ScrollSection } from "../../components/ScrollSection/ScrollSection";
import { photos } from "../../data/images";
import { artist } from "../../data/artist";
import styles from "./Hero.module.scss";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const photo = photos.heroNight;

  useScrollScene(ref, ({ scope, desktop }) => {
    const q = gsap.utils.selector(scope);
    const title = q("[data-hero=title]")[0];
    const split = SplitText.create(title, {
      type: "lines,words,chars",
      mask: "lines",
      maskClass: "split-mask",
      charsClass: "split-char",
    });

    // 1. Entrance: the frame opens, the image settles, the name rises.
    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro
      .fromTo(q("[data-hero=media]"), { clipPath: "inset(50% 0% 50% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" })
      .fromTo(q("[data-hero=img]"), { scale: 1.3 }, { scale: 1, duration: 2.2 }, 0)
      .from(split.chars, { yPercent: 120, duration: 1.3, stagger: 0.07 }, 0.7)
      .from(q("[data-hero=fade]"), { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.12 }, 1.5);

    // 2. Scroll: name leaves, the picture pushes in and closes down to a frame.
    const out = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: scope,
        start: "top top",
        end: () => `+=${window.innerHeight * (desktop ? 1.2 : 1)}`,
        scrub: 0.8,
        pin: true,
        anticipatePin: 1,
        // If the visitor scrolls during the entrance, finish it so the two never fight.
        onUpdate: (self) => {
          if (self.progress > 0 && intro.isActive()) intro.progress(1);
        },
      },
    });
    out
      .fromTo(q("[data-hero=fade]"), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -16, duration: 0.25, stagger: 0.03, immediateRender: false }, 0)
      .fromTo(split.chars, { yPercent: 0 }, { yPercent: -125, duration: 0.5, stagger: 0.04, immediateRender: false }, 0.05)
      .fromTo(
        q("[data-hero=frame]"),
        { clipPath: "inset(0% 0% 0% 0%)" },
        { clipPath: desktop ? "inset(17% 31% 17% 31%)" : "inset(24% 13% 24% 13%)", duration: 0.7, ease: "power2.inOut" },
        0.3
      )
      .fromTo(q("[data-hero=zoom]"), { scale: 1 }, { scale: 1.22, duration: 1 }, 0)
      .to(q("[data-hero=caption]"), { autoAlpha: 0, duration: 0.2 }, 0.1)
      .to(q("[data-hero=frame]"), { yPercent: -6, duration: 0.3 }, 0.7);

    // 3. Pointer drift (desktop, fine pointers only).
    if (desktop && window.matchMedia("(pointer: fine)").matches) {
      const img = q("[data-hero=img]");
      const x = gsap.quickTo(img, "xPercent", { duration: 1.2, ease: "power3.out" });
      const y = gsap.quickTo(img, "yPercent", { duration: 1.2, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        x((e.clientX / window.innerWidth - 0.5) * -2.5);
        y((e.clientY / window.innerHeight - 0.5) * -2.5);
      };
      window.addEventListener("pointermove", onMove);
      return () => window.removeEventListener("pointermove", onMove);
    }
  });

  return (
    <ScrollSection id="top" label="Introduction" className={styles.hero} ref={ref}>
      <div className={styles.stage}>
        <div className={styles.media} data-hero="media">
          <div className={styles.frame} data-hero="frame">
            <div className={styles.zoom} data-hero="zoom">
              <img
                className={styles.img}
                data-hero="img"
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className={styles.scrim} />
          </div>
        </div>

        <h1 className={styles.title} data-hero="title">
          Wizkid
        </h1>

        <p className={styles.intro} data-hero="fade">
          {artist.introLine}
        </p>

        <div className={styles.scroll} data-hero="fade">
          <span>Scroll</span>
          <ArrowDown size={18} strokeWidth={1.75} aria-hidden="true" />
        </div>

        <p className={styles.caption} data-hero="caption">
          {artist.heroCaption}
        </p>
      </div>
    </ScrollSection>
  );
}
