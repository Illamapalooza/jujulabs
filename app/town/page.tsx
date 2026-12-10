import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Rail } from "@/components/rail";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Work } from "@/components/work";
import { Lab } from "@/components/lab";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Raftel Town · jujulabs",
  description:
    "Walk around Raftel Town — an interactive, Pokémon Emerald-style version of the jujulabs portfolio by Julius Baliling.",
  openGraph: {
    title: "Raftel Town · jujulabs",
    description: "An interactive, Pokémon Emerald-style version of the jujulabs portfolio.",
    url: "https://jujulabs.co/town",
  },
};

export default function RaftelTownPage() {
  return (
    <>
      <Nav />
      <Rail />
      <div className="lg:pl-64">
        <main>
          <Hero />
          <Services />
          <Work />
          <Lab />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
