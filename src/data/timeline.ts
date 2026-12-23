import type { PhotoKey } from "./images";

export interface Milestone {
  year: string;
  title: string;
  body: string;
  photo: PhotoKey;
  /** Stage colour while this milestone is on screen. */
  stage: string;
}

export const timeline: Milestone[] = [
  {
    year: "1990",
    title: "Surulere, Lagos",
    body: "Ayodeji Ibrahim Balogun is born on 16 July. He starts recording at eleven, in a group of church friends called the Glorious Five.",
    photo: "trafficCrowd",
    stage: "#0a0909",
  },
  {
    year: "2011",
    title: "Superstar",
    body: "Signed to Empire Mates Entertainment in 2009, he releases “Holla at Your Boy” in 2010. His debut album follows on 12 June 2011.",
    photo: "danfoGolden",
    stage: "#3d0b17",
  },
  {
    year: "2014",
    title: "Ayo and “Ojuelegba”",
    body: "The second album arrives on 17 September. “Ojuelegba” looks back at his early struggles, and its 2015 remix adds Drake and Skepta.",
    photo: "danfoAerial",
    stage: "#0a0909",
  },
  {
    year: "2016",
    title: "“One Dance”",
    body: "He features on Drake’s “One Dance”. The song spends ten non-consecutive weeks at number one on the US Billboard Hot 100.",
    photo: "spotlights",
    stage: "#2a0a12",
  },
  {
    year: "2017",
    title: "Sounds from the Other Side",
    body: "After signing a multi-album deal with RCA Records, he releases his third album on 14 July. It is his first entry on the Billboard 200 and the UK Albums Chart.",
    photo: "skyline",
    stage: "#0a0909",
  },
  {
    year: "2020",
    title: "Made in Lagos",
    body: "The fourth album lands on 30 October and tops Billboard’s World Albums chart. “Essence”, with Tems, is the first Nigerian song to chart on the Hot 100.",
    photo: "danfoBlue",
    stage: "#3d0b17",
  },
  {
    year: "2021",
    title: "Global recognition",
    body: "“Brown Skin Girl”, with Beyoncé, wins the Grammy for Best Music Video. The “Essence” remix with Justin Bieber reaches the Hot 100 top ten, and Made in Lagos is nominated for Best Global Music Album.",
    photo: "redSeats",
    stage: "#0a0909",
  },
];
