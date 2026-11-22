import Footer from "@/components/Footer/Footer";
import Games from "@/components/Games/Games";
import Hero from "@/components/Hero/Hero";
import Lineup from "@/components/Lineup/Lineup";
import Manifesto from "@/components/Manifesto/Manifesto";
import Nav from "@/components/Nav/Nav";
import Pricing from "@/components/Pricing/Pricing";
import Visit from "@/components/Visit/Visit";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Lineup />
        <Manifesto />
        <Pricing />
        <Games />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
