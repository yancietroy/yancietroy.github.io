import { About } from "@/components/About";
import { ContactBand } from "@/components/ContactBand";
import { Hero } from "@/components/Hero";
import { SecretsHud } from "@/components/SecretsHud";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WorkMarquee } from "@/components/WorkMarquee";
import { WorkSection } from "@/components/WorkSection";
import { YearInBlocks } from "@/components/YearInBlocks";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip">
        <Hero />
        <WorkMarquee />
        <WorkSection />
        <About />
        <YearInBlocks />
        <ContactBand />
      </main>
      <SiteFooter />
      <SecretsHud />
    </>
  );
}
