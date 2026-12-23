export interface Album {
  slug: string;
  title: string;
  year: number;
  released: string;
  note: string;
  /** Background of the scene while this album is in view. */
  stage: string;
  /** Placeholder cover colours (used until real artwork is added). */
  art: { bg: string; fg: string };
}

/**
 * To use official cover art, add a file named after the slug in src/assets/albums/
 * (e.g. superstar.webp). AlbumArt picks it up automatically.
 */
export const albums: Album[] = [
  {
    slug: "superstar",
    title: "Superstar",
    year: 2011,
    released: "12 June 2011",
    note: "The debut, on Empire Mates Entertainment. It carries “Holla at Your Boy” and “Pakurumo”, and it is recorded in English and Yoruba.",
    stage: "#0a0909",
    art: { bg: "#c9a86a", fg: "#0a0909" },
  },
  {
    slug: "ayo",
    title: "Ayo",
    year: 2014,
    released: "17 September 2014",
    note: "The second album holds “Ojuelegba”, a song about his early struggles, and “Jaiye Jaiye” with Femi Kuti.",
    stage: "#3d0b17",
    art: { bg: "#efeadf", fg: "#3d0b17" },
  },
  {
    slug: "sounds-from-the-other-side",
    title: "Sounds from the Other Side",
    year: 2017,
    released: "14 July 2017",
    note: "His first release under the RCA Records deal. Guests include Drake on “Come Closer”, Chris Brown, Ty Dolla $ign and Major Lazer.",
    stage: "#101418",
    art: { bg: "#3d0b17", fg: "#efeadf" },
  },
  {
    slug: "made-in-lagos",
    title: "Made in Lagos",
    year: 2020,
    released: "30 October 2020",
    note: "Fourteen tracks, with Tems on “Essence”, Burna Boy on “Ginger”, H.E.R. on “Smile” and Skepta on “Longtime”.",
    stage: "#1d0a10",
    art: { bg: "#0a0909", fg: "#c9a86a" },
  },
  {
    slug: "more-love-less-ego",
    title: "More Love, Less Ego",
    year: 2022,
    released: "11 November 2022",
    note: "His fifth studio album, released two years after Made in Lagos.",
    stage: "#0e1310",
    art: { bg: "#efeadf", fg: "#0a0909" },
  },
  {
  slug: "morayo",
  title: "Morayo",
  year: 2024,
  released: "22 November 2024",
  note: "His sixth studio album, dedicated to the memory of his late mother, Jane Dolapo Balogun.",
  stage: "#0e1310",
  art: { bg: "#efeadf", fg: "#0a0909" },
},
];
