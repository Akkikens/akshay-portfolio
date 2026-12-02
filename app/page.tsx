import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { buildJsonLd } from "@/lib/jsonld";

import Hero from "@/components/sections/Hero";
import StatusStrip from "@/components/sections/StatusStrip";
import Apps from "@/components/sections/Apps";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import OpenSource from "@/components/sections/OpenSource";
import Certifications from "@/components/sections/Certifications";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import CaseStudyCards from "@/components/sections/CaseStudyCards";

/**
 * The Talk Bill: the bill's face (name, portrait, running order), then one
 * full-width band per section, closing on the ink band with contact.
 */
export default function Home() {
  return (
    <div id="top" className="min-h-screen w-full">
      <JsonLd data={buildJsonLd()} />
      <link rel="preload" as="image" href="/portrait-hero.webp" fetchPriority="high" />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <StatusStrip />
        <About />
        <Experience />
        <section aria-labelledby="case-studies-title" className="on-band bg-band py-16 text-band-ink md:py-20">
          <div className="mx-auto max-w-[88rem] px-5 md:px-11">
            <h2 id="case-studies-title" className="display text-[clamp(2rem,4.4vw,3.5rem)]">
              How the agent work was built
            </h2>
            <div className="mt-9">
              <CaseStudyCards />
            </div>
          </div>
        </section>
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
