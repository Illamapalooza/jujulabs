import { Nav } from "@/components/nav";
import { Rail } from "@/components/rail";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Work } from "@/components/work";
import { Lab } from "@/components/lab";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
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
