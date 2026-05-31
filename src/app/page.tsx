import PageLayout from "@/components/PageLayout";
import Hero from "@/components/Hero";
import Achievements from "@/components/Achievements";
import FeaturedProjects from "@/components/FeaturedProjects";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import AdditionalSections from "@/components/AdditionalSections";
import Contact from "@/components/Contact";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <Achievements />
      <FeaturedProjects />
      <CTASection />
      <Services />
      <Portfolio />
      <Experience />
      <Skills />
      <AdditionalSections />
      <Contact />
    </PageLayout>
  );
}
