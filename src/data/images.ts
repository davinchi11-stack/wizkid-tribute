import heroNight from "../assets/images/hero-lagos-night.webp";
import skyline from "../assets/images/wiz-large.jpg";
import danfoAerial from "../assets/images/danfo-aerial-market.webp";
import danfoGolden from "../assets/images/ss-era.jpg";
import danfoBlue from "../assets/images/made-in-lag.jpg";
import trafficCrowd from "../assets/images/lagos-traffic-crowd.webp";
import spotlights from "../assets/images/wiz-intro.jpg";
import redSeats from "../assets/images/s-f-t-o-s-era.jpg";
import bridge from "../assets/images/lagos-bridge-lagoon.webp";
import openStage from "../assets/images/open-air-stage.webp";

export interface Photo {
  src: string;
  width: number;
  height: number;
  /** Describes what is actually in the frame. */
  alt: string;
  credit: string;
  /**
   * These are atmosphere photographs (Lagos and stage settings) that stand in
   * until licensed portraits of Wizkid are added. Swap the file, keep the slot.
   */
  placeholderFor: string;
}

const PORTRAIT = "Licensed Wizkid portrait";
const LIVE = "Licensed Wizkid live photograph";

export const photos = {
  heroNight: {
    src: heroNight, width: 1800, height: 1440,
    alt: "Lagos at night: yellow danfo buses under a green road sign pointing to Ikeja and Lagos.",
    credit: "David Iloba", placeholderFor: PORTRAIT,
  },
  skyline: {
    src: skyline, width: 1800, height: 1339,
    alt: "The Lagos skyline across the lagoon, with a boat leaving a wake in the foreground.",
    credit: "Fawaz Onakoya", placeholderFor: PORTRAIT,
  },
  danfoAerial: {
    src: danfoAerial, width: 1800, height: 1200,
    alt: "A yellow danfo bus seen from above, beside a busy Lagos street market.",
    credit: "Ademola Adeola", placeholderFor: PORTRAIT,
  },
  danfoGolden: {
    src: danfoGolden, width: 1800, height: 1200,
    alt: "Street life in Lagos at golden hour, with people beside a yellow danfo bus.",
    credit: "Ademola Adeola", placeholderFor: PORTRAIT,
  },
  danfoBlue: {
    src: danfoBlue, width: 1800, height: 1200,
    alt: "A yellow danfo bus on a Lagos road under a bright blue sky.",
    credit: "Omotayo Tajudeen", placeholderFor: PORTRAIT,
  },
  trafficCrowd: {
    src: trafficCrowd, width: 1800, height: 1200,
    alt: "Passengers crowd around painted yellow buses at a Lagos bus park.",
    credit: "Ademola Adeola", placeholderFor: PORTRAIT,
  },
  spotlights: {
    src: spotlights, width: 1800, height: 1200,
    alt: "A row of stage spotlights cutting through haze in a dark hall.",
    credit: "Filipe Braggio", placeholderFor: LIVE,
  },
  redSeats: {
    src: redSeats, width: 1800, height: 1200,
    alt: "A few red theatre seats lit in an otherwise dark auditorium.",
    credit: "Tima Miroshnichenko", placeholderFor: LIVE,
  },
  bridge: {
    src: bridge, width: 1800, height: 1200,
    alt: "A long bridge crossing the lagoon in Lagos, with a small boat on the water.",
    credit: "Ben Iwara", placeholderFor: PORTRAIT,
  },
  openStage: {
    src: openStage, width: 1800, height: 2700,
    alt: "An open-air stage at night, lit by truss lights, with a screen and a few people on the floor.",
    credit: "Artem Saranin", placeholderFor: LIVE,
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
