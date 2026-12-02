import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Footer from "@/components/layout/Footer";
import SubpageHeader from "@/components/layout/SubpageHeader";
import Lens from "@/components/motion/Lens";
import Frame from "@/components/ui/Frame";
import CaseStudyCards from "@/components/sections/CaseStudyCards";
import JsonLd from "@/components/seo/JsonLd";
import { caseStudies, caseStudyBySlug } from "@/lib/caseStudies";
import { apps, projects } from "@/lib/content";
import { buildCaseStudyJsonLd } from "@/lib/jsonld";
import { shareImages, site } from "@/lib/site";
import Link from "next/link";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = caseStudyBySlug((await params).slug);
  if (!study) return {};
  const path = `/work/${study.slug}/`;
  return {
    title: study.metaTitle,
    description: study.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: `${site.url}${path}`,
      title: `${study.metaTitle} · ${site.name}`,
      description: study.description,
      images: shareImages.og,
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.metaTitle} · ${site.name}`,
      description: study.description,
      images: shareImages.twitter,
    },
  };
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

/**
 * The print twin for a case-study picture, found by matching its source
 * against the registry images (lib/caseStudies.ts carries no twins).
 */
function printFor(src: string): string | undefined {
  return (
    apps.find((a) => a.screen?.src === src)?.screen?.print ??
    projects.find((p) => p.image?.src === src)?.image?.print
  );
}

/**
 * One case study: breadcrumb, the header (H1, summary, figures, links), the
 * product image, then problem / approach / architecture / results as ruled
 * sections, and links on to the other studies and home. Fully
 * server-rendered so every word is in the static HTML.
 */
export default async function CaseStudyPage({ params }: Props) {
  const study = caseStudyBySlug((await params).slug);
  if (!study) notFound();
  const tall = study.image && study.image.height > study.image.width;

  const print = study.image ? printFor(study.image.src) : undefined;

  return (
    <div className="min-h-screen w-full">
      <JsonLd data={buildCaseStudyJsonLd(study)} />
      <SubpageHeader />

      <main id="main" className="mx-auto max-w-[76rem] px-5 pb-24 pt-28 md:px-10 md:pt-32">
        <nav aria-label="Breadcrumb" className="t-note text-ink-dim">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">Home</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/work/" className="hover:text-ink">Case studies</Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">{study.name}</li>
          </ol>
        </nav>

        <header className="mt-6 border-t border-line-bright pt-6">
          <h1 className="t-h2 max-w-[30ch]">{study.title}</h1>
          <p className="t-note mt-4 text-ink-faint">
            {study.org} · {study.period} · {study.role}
          </p>
          <p className="mt-5 max-w-[65ch]">{study.summary}</p>

          {study.stats.length ? (
            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 sm:flex sm:flex-wrap sm:gap-x-12">
              {study.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <dt className="t-note order-2 text-ink-faint">{stat.label}</dt>
                  <dd className="t-figure order-1 m-0">{stat.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {study.links.length ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {study.links.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${i === 0 ? "btn--solid" : ""}`}
                >
                  {link.label}
                  <ArrowIcon />
                </a>
              ))}
            </div>
          ) : null}
        </header>

        <div className={`mt-12 grid gap-10 ${study.image ? (tall ? "lg:grid-cols-[minmax(0,1fr)_16rem]" : "") : ""}`}>
          <div className="flex flex-col">
            {study.image && !tall ? (
              <Frame n={1} label={study.name} className="mb-10">
                <Lens
                  src={study.image.src}
                  under={print}
                  alt={study.image.alt}
                  width={study.image.width}
                  height={study.image.height}
                  className="rounded-[10px] border border-line-bright bg-raised"
                  imgClassName="object-cover"
                  aspect={`${study.image.width} / ${study.image.height}`}
                />
              </Frame>
            ) : null}

            {study.sections.map((section) => (
              <section key={section.heading} className="rule-row grid gap-x-10 gap-y-4 py-8 md:grid-cols-[16rem_minmax(0,1fr)]">
                <h2 className="t-h2">{section.heading}</h2>
                <div className="max-w-[65ch]">
                  {section.paragraphs?.map((p) => (
                    <p key={p} className="mb-3">
                      {p}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}

            <section className="rule-row grid gap-x-10 gap-y-4 py-8 md:grid-cols-[16rem_minmax(0,1fr)]">
              <h2 className="t-h2">Stack</h2>
              <p className="max-w-[65ch] text-ink-dim">{study.stack.join(" / ")}</p>
            </section>
          </div>

          {study.image && tall ? (
            <Frame
              n={1}
              label={study.name}
              className="order-first mx-auto w-full max-w-[16rem] lg:order-none lg:sticky lg:top-24 lg:self-start"
            >
              <Lens
                src={study.image.src}
                under={print}
                alt={study.image.alt}
                width={study.image.width}
                height={study.image.height}
                size={150}
                className="rounded-[22px] border border-line-bright bg-raised"
                imgClassName="object-cover"
                aspect={`${study.image.width} / ${study.image.height}`}
              />
            </Frame>
          ) : null}
        </div>

        <section aria-labelledby="more-work" className="mt-20">
          <h2 id="more-work" className="t-h2">
            More case studies
          </h2>
          <div className="mt-6">
            <CaseStudyCards exclude={study.slug} />
          </div>
          <p className="mt-10">
            <Link href="/" className="link-sweep font-semibold">
              Back to Akshay Kalapgar&apos;s homepage
            </Link>{" "}
            or{" "}
            <Link href="/#contact" className="link-sweep font-semibold">
              get in touch about AI agent roles
            </Link>
            .
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
