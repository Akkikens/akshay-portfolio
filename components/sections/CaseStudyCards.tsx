import { caseStudies } from "@/lib/caseStudies";
import Link from "next/link";

/**
 * Ruled columns linking to the /work/ case studies, used on the homepage and
 * on /work/. On hover the title takes the accent underline; nothing inverts.
 * Internal links, visible in the static HTML from the first paint.
 * `columns` sets the breakpoint where the list splits into columns, since
 * the homepage body column is narrower than /work/.
 */
export default function CaseStudyCards({
  exclude,
  columns = "md",
}: {
  exclude?: string;
  columns?: "md" | "xl";
}) {
  const items = caseStudies.filter((c) => c.slug !== exclude);
  const three = columns === "xl" ? "xl:grid-cols-3" : "md:grid-cols-3";
  const two = columns === "xl" ? "xl:grid-cols-2" : "md:grid-cols-2";
  return (
    <ul className={`grid gap-x-8 ${items.length > 2 ? three : two}`}>
      {items.map((study) => (
        <li key={study.slug} className="rule-row">
          <Link href={`/work/${study.slug}/`} className="group flex h-full flex-col gap-3 pb-8 pt-5">
            <span className="t-note text-ink-faint">
              {study.org} · {study.period}
            </span>
            <span className="t-h3 decoration-accent decoration-2 underline-offset-4 group-hover:underline group-focus-visible:underline">
              {study.title}
            </span>
            <span className="text-ink-dim">{study.description}</span>
            <span className="link-sweep mt-auto self-start pt-2 font-semibold">Read the {study.name} case study</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
