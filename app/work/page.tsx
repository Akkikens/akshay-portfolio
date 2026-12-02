import type { Metadata } from "next";

import Footer from "@/components/layout/Footer";
import SubpageHeader from "@/components/layout/SubpageHeader";
import CaseStudyCards from "@/components/sections/CaseStudyCards";
import { shareImages, site } from "@/lib/site";
import Link from "next/link";

const description =
  "Case studies from AI agent engineer Akshay Kalapgar: Goldi, a production career agent for 100K+ users, MCP servers and Claude Code tooling, and Wingline.";

export const metadata: Metadata = {
  title: "Case studies: AI agent work",
  description,
  alternates: { canonical: "/work/" },
  openGraph: {
    url: `${site.url}/work/`,
    title: `Case studies: AI agent work · ${site.name}`,
    description,
    images: shareImages.og,
  },
  twitter: {
    card: "summary_large_image",
    title: `Case studies: AI agent work · ${site.name}`,
    description,
    images: shareImages.twitter,
  },
};

/** Index of the /work/ case studies. */
export default function WorkIndex() {
  return (
    <div className="min-h-screen w-full">
      <SubpageHeader />
      <main id="main" className="mx-auto max-w-[88rem] px-5 pb-24 pt-28 md:px-11 md:pt-36">
        <h1 className="display text-[clamp(2.75rem,7vw,6rem)]">AI agent work, in detail</h1>
        <p className="mt-6 max-w-[62ch] text-[1.125rem] leading-[1.55] text-ink-dim">
          How I build agent systems that hold up in production: the problem, the approach, the
          architecture and what it changed.
        </p>
        <div className="mt-12">
          <CaseStudyCards />
        </div>
        <p className="mt-12 text-[1rem] text-ink-dim">
          <Link href="/" className="link-sweep font-bold text-ink">
            Back to Akshay Kalapgar&apos;s homepage
          </Link>
        </p>
      </main>
      <Footer />
    </div>
  );
}
