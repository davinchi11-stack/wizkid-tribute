import { useRef } from "react";
import { gsap, SplitText } from "../../lib/gsap";
import { useScrollScene } from "../../hooks/useScrollScene";
import { ScrollSection } from "../../components/ScrollSection/ScrollSection";
import { ImageReveal } from "../../components/ImageReveal/ImageReveal";
import { photos } from "../../data/images";
import { artist } from "../../data/artist";
import styles from "./Artist.module.scss";

export function Artist() {
  const ref = useRef<HTMLElement>(null);
  const photo = photos.skyline;

  useScrollScene(ref, ({ scope, desktop }) => {
    const q = gsap.utils.selector(scope);
    const stage = q("[data-artist=stage]")[0] as HTMLElement;
    const statement = q("[data-artist=statement]")[0] as HTMLElement;
    const heading = q("[data-artist=heading]")[0];

    const split = SplitText.create(heading, { type: "words", wordsClass: "split-word" });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: scope,
        start: "top top",
        end: () => `+=${window.innerHeight * (desktop ? 3.2 : 2.6)}`,
        scrub: 0.9,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // Act one: the statement lights up word by word, centred on the screen.
    tl.fromTo(split.words, { opacity: 0.1 }, { opacity: 1, stagger: 0.35, duration: 0.6 }, 0);

    // Act two: it settles into the corner while the picture opens and the story arrives.
    const settle = 2.2;
    tl.fromTo(
      statement,
      { y: () => (stage.clientHeight - statement.offsetHeight) / 2 - statement.offsetTop, scale: 1 },
      { y: 0, scale: desktop ? 0.42 : 0.5, duration: 1.4, ease: "power3.inOut" },
      settle
    )
      .fromTo(
        q("[data-artist=image]"),
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut" },
        settle + 0.15
      )
      .fromTo(q("[data-artist=image] [data-zoom]"), { scale: 1.4 }, { scale: 1, duration: 1.6, ease: "power3.out" }, settle + 0.15)
      .fromTo(
        q("[data-artist=copy]"),
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.45, ease: "power2.out" },
        settle + 1.0
      );
  });

  return (
    <ScrollSection id="story" label="The artist" className={styles.section} ref={ref}>
      <div className={styles.stage} data-artist="stage">
        <div className={styles.statement} data-artist="statement">
          <h2 className={styles.heading} data-artist="heading">
            From<br className={styles.brM} /> Lagos<br /> to the<br className={styles.brM} /> <em>world.</em>
          </h2>
        </div>

        <ImageReveal
          className={styles.image}
          data-artist="image"
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          objectPosition="30% 50%"
        />

        <div className={styles.copyBlock}>
          {artist.story.map((p) => (
            <p key={p} className={styles.copy} data-artist="copy">
              {p}
            </p>
          ))}
        </div>
      </div>
    </ScrollSection>
  );
}
