import { useRef } from "react";
import { gsap, SplitText } from "../../lib/gsap";
import { useScrollScene } from "../../hooks/useScrollScene";
import { ScrollSection } from "../../components/ScrollSection/ScrollSection";
import { ImageReveal } from "../../components/ImageReveal/ImageReveal";
import { timeline } from "../../data/timeline";
import { photos } from "../../data/images";
import styles from "./Journey.module.scss";

export function Journey() {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ scope, desktop }) => {
    const q = gsap.utils.selector(scope);
    const slides = q("[data-j=slide]") as HTMLElement[];
    const labels = q("[data-j=label]");
    const fill = q("[data-j=fill]");
    const N = slides.length;

    const parts = slides.map((slide) => {
      const s = gsap.utils.selector(slide);
      const yearEl = s("[data-j=year]")[0];
      const split = SplitText.create(yearEl, { type: "lines,words,chars", mask: "lines", maskClass: "split-mask" });
      return {
        chars: split.chars,
        copy: s("[data-j=copy]"),
        photo: s("[data-j=photo]"),
        zoom: s("[data-j=photo] [data-zoom]"),
      };
    });

    // Opening: the first scene is revealed as the section arrives, before the pin starts.
    const first = parts[0];
    const opening = gsap
      .timeline({ scrollTrigger: { trigger: scope, start: "top 60%", once: true } })
      .fromTo(first.photo, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut" }, 0)
      .fromTo(first.zoom, { scale: 1.35 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0)
      .fromTo(first.chars, { yPercent: 125 }, { yPercent: 0, duration: 1, stagger: 0.06, ease: "expo.out" }, 0.3)
      .fromTo(first.copy, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.6);

    // Scrubbed story: one pinned stage, seven scenes.
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: scope,
        start: "top top",
        end: () => `+=${window.innerHeight * (N - 1 + 0.7) * (desktop ? 0.95 : 0.8)}`,
        scrub: 0.7,
        pin: true,
        anticipatePin: 1,
        // Hand over cleanly: the scroll timeline owns these properties once the pin begins.
        onEnter: () => {
          opening.progress(1);
        },
      },
    });

    gsap.set(labels[0], { color: "#efeadf" });
    parts.forEach((part, i) => {
      if (i === 0) return;
      const prev = parts[i - 1];
      const t = i - 0.38;
      tl.to(prev.chars, { yPercent: -125, stagger: 0.04, duration: 0.4, ease: "power2.in" }, t)
        .to(prev.copy, { autoAlpha: 0, y: -16, duration: 0.35, ease: "power2.in" }, t)
        .to(scope, { backgroundColor: timeline[i].stage, duration: 0.7 }, t)
        .fromTo(part.photo, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "power2.inOut" }, t)
        .fromTo(part.zoom, { scale: 1.3 }, { scale: 1, duration: 1, ease: "power2.out" }, t)
        .fromTo(part.chars, { yPercent: 125 }, { yPercent: 0, stagger: 0.05, duration: 0.5, ease: "power3.out" }, i - 0.18)
        .fromTo(part.copy, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, i - 0.02)
        .to(fill, { scaleX: i / (N - 1), duration: 0.7 }, t)
        .to(labels[i - 1], { color: "#a39d92", duration: 0.3 }, t)
        .to(labels[i], { color: "#efeadf", duration: 0.3 }, t + 0.3);
    });
    tl.to({}, { duration: 0.7 }, N - 1);
  });

  return (
    <ScrollSection id="journey" label="The journey" className={styles.section} ref={ref}>
      <div className={styles.stage}>
        <h2 className={styles.heading}>The journey</h2>

        <div className={styles.slides}>
          {timeline.map((m) => {
            const photo = photos[m.photo];
            return (
              <article key={m.year} className={styles.slide} data-j="slide">
                <ImageReveal
                  className={styles.photo}
                  data-j="photo"
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                />
                <h3 className={styles.year} data-j="year">
                  {m.year}
                </h3>
                <div className={styles.copy} data-j="copy">
                  <h4 className={styles.title}>{m.title}</h4>
                  <p className={styles.body}>{m.body}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className={styles.rail} aria-hidden="true">
          <div className={styles.track}>
            <div className={styles.fill} data-j="fill" />
          </div>
          <ol className={styles.labels}>
            {timeline.map((m) => (
              <li key={m.year} data-j="label">
                <span className={styles.long}>{m.year}</span>
                <span className={styles.short}>’{m.year.slice(2)}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </ScrollSection>
  );
}
