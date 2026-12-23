import { useRef, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger, SplitText } from "../../lib/gsap";
import { useScrollScene } from "../../hooks/useScrollScene";
import { ScrollSection } from "../../components/ScrollSection/ScrollSection";
import { AlbumArt } from "../../components/AlbumArt/AlbumArt";
import { albums } from "../../data/albums";
import styles from "./Discography.module.scss";

/** Title sizes, in vw: [desktop, mobile]. Measured against Syne 800 so every title fits. */
const SIZES: Record<string, [number, number]> = {
  superstar: [8.8, 8.8],
  ayo: [24, 28],
  "sounds-from-the-other-side": [6.9, 11.5],
  "made-in-lagos": [12, 12.5],
  "more-love-less-ego": [8.8, 12.5],
   "morayo": [9.5, 12.5],
};

export function Discography() {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ scope, desktop }) => {
    const q = gsap.utils.selector(scope);
    const track = q("[data-d=track]")[0] as HTMLElement;
    const panels = q("[data-d=panel]") as HTMLElement[];
    const distance = () => track.scrollWidth - window.innerWidth;
    const length = () => distance() * (desktop ? 0.8 : 1.5);

    // Vertical scroll drives the horizontal track.
    const slide = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: scope,
        start: "top top",
        end: () => `+=${length()}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    gsap.fromTo(
      q("[data-d=fill]"),
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: scope, start: "top top", end: () => `+=${length()}`, scrub: true, invalidateOnRefresh: true },
      }
    );

    // Intro heading rises in as the section pins.
    const introSplit = SplitText.create(q("[data-d=intro-title]")[0], {
      type: "lines,words,chars",
      mask: "lines",
      maskClass: "split-mask",
    });
    gsap.from(introSplit.chars, {
      yPercent: 115,
      duration: 1.1,
      stagger: 0.04,
      ease: "expo.out",
      scrollTrigger: { trigger: scope, start: "top 60%", once: true },
    });

    // Stage colour follows whichever record is in the middle of the screen.
    ScrollTrigger.create({
      trigger: panels[0],
      containerAnimation: slide,
      start: "left 55%",
      end: "right 55%",
      onToggle: (self) => self.isActive && gsap.to(scope, { backgroundColor: "#0a0909", duration: 0.7, overwrite: "auto" }),
    });

    panels.slice(1).forEach((panel, i) => {
      const album = albums[i];
      const p = gsap.utils.selector(panel);
      const nameEl = p("[data-d=name]")[0];
      const split = SplitText.create(nameEl, { type: "lines,words,chars", mask: "lines", maskClass: "split-mask" });

      ScrollTrigger.create({
        trigger: panel,
        containerAnimation: slide,
        start: "left 55%",
        end: "right 55%",
        onToggle: (self) => self.isActive && gsap.to(scope, { backgroundColor: album.stage, duration: 0.7, overwrite: "auto" }),
      });

      // Title letters climb out of the mask as the panel arrives.
      gsap.fromTo(
        split.chars,
        { yPercent: 115 },
        {
          yPercent: 0,
          ease: "none",
          stagger: 0.04,
          scrollTrigger: { trigger: panel, containerAnimation: slide, start: "left 85%", end: "left 25%", scrub: true },
        }
      );

      // Artwork opens upward, then drifts against the track for depth.
      gsap.fromTo(
        p("[data-d=art]"),
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "power2.out",
          scrollTrigger: { trigger: panel, containerAnimation: slide, start: "left 90%", end: "left 40%", scrub: true },
        }
      );
      gsap.fromTo(
        p("[data-d=art-wrap]"),
        { xPercent: desktop ? 16 : 10 },
        {
          xPercent: desktop ? -16 : -10,
          ease: "none",
          scrollTrigger: { trigger: panel, containerAnimation: slide, start: "left 100%", end: "right 0%", scrub: true },
        }
      );

      gsap.fromTo(
        p("[data-d=meta]"),
        { autoAlpha: 0, y: 16 },
        {
          autoAlpha: 1,
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: panel, containerAnimation: slide, start: "left 70%", end: "left 40%", scrub: true },
        }
      );
    });
  });

  return (
    <ScrollSection id="music" label="The music" className={styles.section} ref={ref}>
      <div className={styles.viewport}>
        <div className={styles.track} data-d="track">
          <div className={styles.intro}>
            <h2 className={styles.introTitle} data-d="intro-title">
              Five <em>records.</em>
            </h2>
            <p className={styles.introNote}>
              A selection, in the order they came out.
              <span className={styles.hint}>
                Keep scrolling <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </span>
            </p>
          </div>

          {albums.map((album) => {
            const [d, m] = SIZES[album.slug];
            return (
              <article
                key={album.slug}
                className={styles.panel}
                data-d="panel"
                style={{ "--d": d, "--m": m, "--stage": album.stage } as CSSProperties}
              >
                <div className={styles.artWrap} data-d="art-wrap">
                  <AlbumArt album={album} className={styles.art} data-d="art" />
                </div>
                <div className={styles.meta} data-d="meta">
                  <p className={styles.released}>Released {album.released}</p>
                  <p className={styles.note}>{album.note}</p>
                </div>
                <h3 className={styles.name} data-d="name">
                  {album.title}
                </h3>
              </article>
            );
          })}
        </div>

        <div className={styles.progress} aria-hidden="true">
          <div className={styles.fill} data-d="fill" />
        </div>
      </div>
    </ScrollSection>
  );
}
