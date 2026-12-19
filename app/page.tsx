import type { Metadata } from "next";
import { About } from "@/components/about/About";
import { Beliefs } from "@/components/beliefs/Beliefs";
import { CaseStudySection } from "@/components/case-study/CaseStudySection";
import { LookForCard } from "@/components/contact/LookForCard";
import { Hero } from "@/components/hero/Hero";
import { IntroCurtain } from "@/components/intro/IntroCurtain";
import { LabStrip } from "@/components/lab/LabStrip";
import { Nav } from "@/components/nav/Nav";
import { SideRail } from "@/components/rail/SideRail";
import { StudioBridge } from "@/components/studio/StudioBridge";
import { KineticBand } from "@/components/flow/KineticBand";
import { ScrollThread } from "@/components/flow/ScrollThread";
import { kineticBand } from "@/content";
import { ToneShift } from "@/components/flow/ToneShift";
import { Footer } from "@/components/ui/Footer";
import { Services } from "@/components/services/Services";
import { Work } from "@/components/work/Work";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <PersonJsonLd />
      <IntroCurtain />
      <SideRail />
      <div className="relative pb-14 lg:pb-0 lg:pl-14">
        <Nav />
        <ToneShift targetId="beliefs" />
        <main>
          <Hero />
          {/* Everything after the hero shares one column and one pen line */}
          <div className="relative overflow-x-clip">
            <ScrollThread />
            <About />
            <Work />
            <CaseStudySection />
            <Services />
            <KineticBand words={kineticBand} />
            <Beliefs />
            <StudioBridge />
            <LabStrip />
            <LookForCard />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
