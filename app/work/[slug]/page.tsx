import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Footer from "@/components/layout/Footer";
import SubpageHeader from "@/components/layout/SubpageHeader";
import CaseStudyCards from "@/components/sections/CaseStudyCards";
import JsonLd from "@/components/seo/JsonLd";
import { caseStudies, caseStudyBySlug } from "@/lib/caseStudies";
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
 * One case study: breadcrumb, a glass header card (H1, summary, stats,
 * links), the product image, then problem / approach / architecture /
 * results as glass panels, and links on to the other studies and home.
 * Fully server-rendered so every word is in the static HTML.
 */
export default async function CaseStudyPage({ params }: Props) {
  const study = caseStudyBySlug((await params).slug);
  if (!study) notFound();
  const tall = study.image && study.image.height > study.image.width;

  return (
    <div className="min-h-screen w-full">
      <JsonLd data={buildCaseStudyJsonLd(study)} />
      <SubpageHeader />

      <main id="main" className="mx-auto max-w-[88rem] px-5 pb-24 pt-24 md:px-11 md:pt-28">
        <nav aria-label="Breadcrumb" className="text-[0.875rem] text-ink-dim">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-signal">Home</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/work/" className="hover:text-signal">Case studies</Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">{study.name}</li>
          </ol>
        </nav>

        <header className="mt-6 border-t-[3px] border-ink pt-6">
          <h1 className="display text-[clamp(2.5rem,6vw,5rem)]">{study.title}</h1>
          <p className="mt-4 text-[1rem] font-bold">
            {study.org} · {study.period} · {study.role}
          </p>
          <p className="mt-5 max-w-3xl text-pretty text-[1.0625rem] leading-[1.7] text-ink-dim">{study.summary}</p>

          {study.stats.length ? (
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:gap-8">
              {study.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <dt className="order-2 text-[0.8125rem] text-ink-faint">{stat.label}</dt>
                  <dd className="display order-1 m-0 text-[3rem]">
                    {stat.value}
                  </dd>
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

        <div className={`mt-8 grid gap-8 ${study.image ? (tall ? "lg:grid-cols-[minmax(0,1fr)_18rem]" : "") : ""}`}>
          <div className="flex flex-col gap-6">
            {study.image && !tall ? (
              <figure className="border border-ink">
                <img
                  src={study.image.src}
                  width={study.image.width}
                  height={study.image.height}
                  alt={study.image.alt}
                  decoding="async"
                  className="block h-auto w-full"
                />
              </figure>
            ) : null}

            {study.sections.map((section) => (
              <section key={section.heading} className="rule-row grid gap-x-9 gap-y-3 py-7 md:grid-cols-[14rem_minmax(0,1fr)]">
                <h2 className="display text-[2rem]">{section.heading}</h2>
                <div className="max-w-[68ch]">
                  {section.paragraphs?.map((p) => (
                    <p key={p} className="mb-3 text-ink-dim">
                      {p}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul className="list-disc space-y-2 pl-5 text-ink-dim marker:text-coral">
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}

            <section className="rule-row grid gap-x-9 gap-y-3 py-7 md:grid-cols-[14rem_minmax(0,1fr)]">
              <h2 className="display text-[2rem]">Stack</h2>
              <p className="max-w-[68ch] font-semibold text-ink-dim">{study.stack.join(" / ")}</p>
            </section>
          </div>

          {study.image && tall ? (
            <figure className="order-first mx-auto w-full max-w-[16rem] lg:order-none lg:sticky lg:top-24 lg:self-start">
              <div className="phone-frame">
                <img
                  src={study.image.src}
                  width={study.image.width}
                  height={study.image.height}
                  alt={study.image.alt}
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
            </figure>
          ) : null}
        </div>

        <section aria-labelledby="more-work" className="mt-16">
          <h2 id="more-work" className="display text-[2.5rem]">
            More case studies
          </h2>
          <div className="mt-6">
            <CaseStudyCards exclude={study.slug} />
          </div>
          <p className="mt-10 text-[1rem] text-ink-dim">
            <Link href="/" className="link-sweep font-bold text-ink">
              Back to Akshay Kalapgar&apos;s homepage
            </Link>{" "}
            or{" "}
            <Link href="/#contact" className="link-sweep font-bold text-ink">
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
