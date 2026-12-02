import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { buildJsonLd } from "@/lib/jsonld";

import Hero from "@/components/sections/Hero";
import Apps from "@/components/sections/Apps";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import OpenSource from "@/components/sections/OpenSource";
import Certifications from "@/components/sections/Certifications";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import CaseStudyCards from "@/components/sections/CaseStudyCards";
import Section from "@/components/ui/Section";
import { hero } from "@/lib/content";

/**
 * The proof sheet: the hero with the portrait under the lens, then one
 * ruled section per registry entry on white, closing on the band with
 * contact and the footer.
 */
export default function Home() {
  return (
    <div id="top" className="min-h-screen w-full">
      <JsonLd data={buildJsonLd()} />
      <link rel="preload" as="image" href={hero.portrait.src} fetchPriority="high" />
      {hero.portrait.print ? <link rel="preload" as="image" href={hero.portrait.print} /> : null}
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Experience />
        <Section title="How the agent work was built" headingId="case-studies-title">
          <CaseStudyCards columns="xl" />
        </Section>
        <Projects />
        <OpenSource />
        <Certifications />
        <Testimonials />
        <Apps />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
