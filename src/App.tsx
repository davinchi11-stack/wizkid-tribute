import { SmoothScroll } from "./components/SmoothScroll/SmoothScroll";
import { Navigation } from "./components/Navigation/Navigation";
import { Hero } from "./sections/Hero/Hero";
import { Artist } from "./sections/Artist/Artist";
import { Journey } from "./sections/Journey/Journey";
import { Discography } from "./sections/Discography/Discography";
import { Influence } from "./sections/Influence/Influence";
import { Outro } from "./sections/Outro/Outro";

export default function App() {
  return (
    <SmoothScroll>
      <Navigation />
      <main>
        <Hero />
        <Artist />
        <Journey />
        <Discography />
        <Influence />
        <Outro />
      </main>
    </SmoothScroll>
  );
}
