import { Header } from "@/sections/header/header";
import { Hero } from "@/sections/hero/hero";
import { About } from "@/sections/about/about";
import { Theme } from "@/sections/theme/theme";
import { Timeline } from "@/sections/timeline/timeline";
import { PreviousEdition } from "@/sections/previous-edition/previous-edition";
import { Sponsors } from "@/sections/sponsors/sponsors";
import { Ambassadors } from "@/sections/ambassadors/ambassadors";
import { Board } from "@/sections/board/board";
import { Contact } from "@/sections/contact/contact";
import { Footer } from "@/sections/footer/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Theme />
        <Timeline />
        <PreviousEdition />
        <Sponsors />
        <Ambassadors />
        <Board />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
