type Tone = "paper" | "raised" | "band";

type SectionProps = {
  /** Anchor id for nav and scroll-spy. Optional for unregistered blocks. */
  id?: string;
  title: string;
  /** Gives the h2 an id and labels the section by it. */
  headingId?: string;
  tone?: Tone;
  /** Title above a full-width body at every size, for rows too wide for the body column. */
  stacked?: boolean;
  children: React.ReactNode;
  className?: string;
};

const TONE: Record<Tone, string> = {
  paper: "bg-void text-ink",
  raised: "bg-raised text-ink",
  band: "on-band bg-band text-band-ink",
};

/**
 * One section of the sheet: a 1px rule, then the title in a fixed left
 * column beside the section body on md+, stacked above it on phones.
 */
export default function Section({
  id,
  title,
  headingId,
  tone = "paper",
  stacked = false,
  children,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`relative scroll-mt-16 py-20 md:py-28 ${TONE[tone]} ${className}`}
    >
      <div className="mx-auto max-w-[76rem] px-5 md:px-10">
        <div
          aria-hidden
          className={`section-rule h-px ${tone === "band" ? "bg-band-line" : "bg-line-bright"}`}
        />
        <div
          className={`mt-6 grid gap-y-8 ${stacked ? "md:gap-y-12" : "md:grid-cols-[16rem_minmax(0,1fr)] md:gap-x-10"}`}
        >
          <h2 id={headingId} className="section-title t-h2">
            {title}
          </h2>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </section>
  );
}
