import { useRef } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { gsap, SplitText } from "../../lib/gsap";
import { useScrollScene } from "../../hooks/useScrollScene";
import { useLenis } from "../../components/SmoothScroll/SmoothScroll";
import { ScrollSection } from "../../components/ScrollSection/ScrollSection";
import { ImageReveal } from "../../components/ImageReveal/ImageReveal";
import { photos } from "../../data/images";
import { artist } from "../../data/artist";
import styles from "./Outro.module.scss";

// const credits = Array.from(new Set(Object.values(photos).map((p) => p.credit)));

export function Outro() {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const photo = photos.spotlights;

  useScrollScene(ref, ({ scope, desktop }) => {
    const q = gsap.utils.selector(scope);
    const stage = q("[data-o=stage]")[0];
    const title = SplitText.create(q("[data-o=title]")[0], { type: "lines,words,chars", mask: "lines", maskClass: "split-mask" });

    // Arrival: the picture opens up as the section rises into view.
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: scope, start: "top bottom", end: "top top", scrub: 0.6 },
      })
      .fromTo(
        q("[data-o=bg]"),
        { clipPath: desktop ? "inset(18% 22% 0% 22%)" : "inset(14% 8% 0% 8%)" },
        { clipPath: "inset(0% 0% 0% 0%)" },
        0
      )
      .fromTo(q("[data-o=bg] [data-zoom]"), { scale: 1.35 }, { scale: 1 }, 0);

    // Finale: pinned for one more screen while the name rises, the links arrive, the picture dims.
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${window.innerHeight * (desktop ? 1.1 : 0.9)}`,
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
        },
      })
      .fromTo(title.chars, { yPercent: 115 }, { yPercent: 0, stagger: 0.06, duration: 0.7, ease: "power3.out" }, 0)
      .fromTo(q("[data-o=closing]"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.45)
      .fromTo(q("[data-o=link]"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.3, ease: "power2.out" }, 0.7)
      .fromTo(q("[data-o=veil]"), { opacity: 0.35 }, { opacity: 0.72, duration: 0.6 }, 1.1)
      .to({}, { duration: 0.2 });
  });

  return (
    <ScrollSection id="end" label="Finale" className={styles.section} ref={ref}>
      <div className={styles.stage} data-o="stage">
        <ImageReveal
          className={styles.bg}
          data-o="bg"
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          objectPosition="50% 60%"
        />
        <div className={styles.veil} data-o="veil" />

        <p className={styles.closing} data-o="closing">
          {artist.closing}
        </p>

        <ul className={styles.links}>
          {artist.socials.map((s) => (
            <li key={s.label} data-o="link">
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                <span>{s.label}</span>
                <span className={styles.handle}>{s.handle}</span>
                <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li data-o="link">
            <button type="button" className={styles.top} onClick={() => (lenis ? lenis.scrollTo(0, { duration: 3 }) : window.scrollTo(0, 0))}>
              <span>Back to the start</span>
              <ArrowUp size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </li>
        </ul>

        <h2 className={styles.title} data-o="title">
          Wizkid
        </h2>
      </div>

      {/* <footer className={styles.colophon}>
        <p>
          The photographs are scenes of Lagos and stage settings by {credits.join(", ")}, from Pexels. They stand in
          for licensed images of Wizkid and can be swapped file for file. Album covers are typographic placeholders until
          official artwork is added.
        </p>
        <p>
          Facts are drawn from public sources including Wikipedia and Billboard chart records. {artist.disclaimer}
        </p>
      </footer> */}

      <footer className={styles.colophon}>

        <div className="left">
          <p>
        A creative tribute to Wizkid, celebrating his music,
        discography and artistic journey through an interactive web experience.
      </p>

        <p>{artist.disclaimer}</p>
        </div>

        <div className="right">
          <p>Designed & Developed by Akpan © 2026.</p>
        </div>
 
     </footer>
    </ScrollSection>
  );
}
