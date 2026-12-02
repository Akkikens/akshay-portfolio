import { caseStudies } from "@/lib/caseStudies";
import Link from "next/link";

/**
 * Ruled columns linking to the /work/ case studies, used on the homepage
 * (on the ink band) and on /work/ (on paper). Colours inherit from the band
 * they sit on; a column inverts to coral on hover as one hard cut. No scroll
 * reveal: these are internal links, visible in the static HTML from the
 * first paint.
 */
export default function CaseStudyCards({ exclude }: { exclude?: string }) {
  const items = caseStudies.filter((c) => c.slug !== exclude);
  return (
    <ul className={`grid gap-x-9 ${items.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map((study) => (
        <li key={study.slug} className="scrub-in border-t border-current">
          <Link
            href={`/work/${study.slug}/`}
            className="group -mx-3 flex h-full flex-col gap-3 px-3 pb-7 pt-5 hover:bg-coral hover:text-on-coral focus-visible:bg-coral focus-visible:text-on-coral"
          >
            <span className="text-[0.9375rem] font-semibold opacity-75">
              {study.org} · {study.period}
            </span>
            <span className="text-[1.5rem] font-bold leading-[1.15] tracking-[-0.015em]">{study.title}</span>
            <span className="opacity-85">{study.description}</span>
            <span className="mt-auto pt-3 font-bold underline decoration-coral decoration-2 underline-offset-4 group-hover:decoration-on-coral">
              Read the {study.name} case study
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
