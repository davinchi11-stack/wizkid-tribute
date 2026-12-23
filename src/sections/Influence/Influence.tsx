import { useRef } from "react";
import { gsap, SplitText } from "../../lib/gsap";
import { useScrollScene } from "../../hooks/useScrollScene";
import { ScrollSection } from "../../components/ScrollSection/ScrollSection";
import { ImageReveal } from "../../components/ImageReveal/ImageReveal";
import { TextReveal } from "../../components/TextReveal/TextReveal";
import { photos } from "../../data/images";
import { artist } from "../../data/artist";
import styles from "./Influence.module.scss";

const row = [...artist.collaborators, ...artist.collaborators];

export function Influence() {
  const ref = useRef<HTMLElement>(null);
  const a = photos.danfoAerial;
  const c = photos.bridge;

  useScrollScene(ref, ({ scope, desktop }) => {
    const q = gsap.utils.selector(scope);
    const vh = () => window.innerHeight;

    // Scene one: a small window in the dark opens to the full frame; the headline climbs in.
    const titleA = SplitText.create(q("[data-i=a-title]")[0], { type: "lines,words,chars", mask: "lines", maskClass: "split-mask" });
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: q("[data-i=a]")[0],
          start: "top top",
          end: () => `+=${vh() * (desktop ? 1.5 : 1.2)}`,
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
        },
      })
      .fromTo(
        q("[data-i=a-image]"),
        { clipPath: desktop ? "inset(26% 36% 26% 36%)" : "inset(30% 14% 30% 14%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" },
        0
      )
      .fromTo(q("[data-i=a-image] [data-zoom]"), { scale: 1.45 }, { scale: 1, duration: 1.3 }, 0)
      .fromTo(titleA.chars, { yPercent: 115 }, { yPercent: 0, stagger: 0.04, duration: 0.7, ease: "power3.out" }, 0.55)
      .fromTo(q("[data-i=a-copy]"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.25, duration: 0.4, ease: "power2.out" }, 1.1)
      .to({}, { duration: 0.5 });

    // Scene two: two rows of names slide in opposite directions with the scroll.
    const rowsTrigger = { trigger: q("[data-i=b]")[0], start: "top bottom", end: "bottom top", scrub: 0.6 };
    gsap.fromTo(q("[data-i=row-1]"), { xPercent: 0 }, { xPercent: desktop ? -32 : -45, ease: "none", scrollTrigger: rowsTrigger });
    gsap.fromTo(q("[data-i=row-2]"), { xPercent: desktop ? -32 : -45 }, { xPercent: 0, ease: "none", scrollTrigger: rowsTrigger });

    // Scene three: the statement lights up word by word over a slow push-in.
    const statement = SplitText.create(q("[data-i=c-title]")[0], { type: "words", wordsClass: "split-word" });
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: q("[data-i=c]")[0],
          start: "top top",
          end: () => `+=${vh() * (desktop ? 1.6 : 1.3)}`,
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
        },
      })
      .fromTo(q("[data-i=c-image] [data-zoom]"), { scale: 1.3 }, { scale: 1, duration: 1.6 }, 0)
      .fromTo(statement.words, { opacity: 0.12 }, { opacity: 1, stagger: 0.18, duration: 0.5 }, 0.1)
      .to({}, { duration: 0.3 });
  });

  return (
    <ScrollSection id="culture" label="Culture and influence" className={styles.section} ref={ref}>
      <div className={styles.sceneA} data-i="a">
        <ImageReveal
          className={styles.bg}
          data-i="a-image"
          src={a.src}
          alt={a.alt}
          width={a.width}
          height={a.height}
          objectPosition="50% 40%"
        />
        <div className={styles.veil} />
        <div className={styles.aInner}>
          <div className={styles.aCopy}>
            <p data-i="a-copy">In 2013 he announced Starboy Entertainment, an imprint for the producers and artists around him.</p>
            <p data-i="a-copy">In 2020 he appeared in Beyoncé’s Black Is King, the visual album that grew out of The Lion King: The Gift.</p>
          </div>
          <h2 className={styles.aTitle} data-i="a-title">
            More than <em>music.</em>
          </h2>
        </div>
      </div>

      <div className={styles.sceneB} data-i="b">
        <TextReveal as="h2" variant="lines" className={styles.bTitle}>
          A sound that crossed <em>borders.</em>
        </TextReveal>

        <p className="sr-only">Collaborators include {artist.collaborators.join(", ")}.</p>
        <div className={styles.rows} aria-hidden="true">
          <div className={styles.row} data-i="row-1">
            {row.map((n, i) => (
              <span key={i} className={styles.name}>
                {n}
              </span>
            ))}
          </div>
          <div className={styles.row} data-i="row-2">
            {[...row].reverse().map((n, i) => (
              <span key={i} className={[styles.name, styles.outline].join(" ")}>
                {n}
              </span>
            ))}
          </div>
        </div>

        <TextReveal as="p" variant="lines" className={styles.bNote}>
          Every name above has shared a record with Wizkid. In the 2018 edition of Guinness World Records he became the
          first Afrobeats artist to appear, for his part in “One Dance”.
        </TextReveal>
      </div>

      <div className={styles.sceneC} data-i="c">
        <ImageReveal
          className={styles.bg}
          data-i="c-image"
          src={c.src}
          alt={c.alt}
          width={c.width}
          height={c.height}
          objectPosition="50% 55%"
        />
        <div className={styles.veil} />
        <h2 className={styles.cTitle} data-i="c-title">
          From Africa to every corner of the <em>world.</em>
        </h2>
      </div>
    </ScrollSection>
  );
}
