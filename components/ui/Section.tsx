import Words from "@/components/motion/Words";

type Tone = "paper" | "coral" | "band";

type SectionProps = {
  id: string;
  index: number;
  label: string;
  title: string;
  annotation?: string;
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
};

const TONE: Record<Tone, string> = {
  paper: "bg-void text-ink",
  coral: "on-coral bg-coral text-on-coral",
  band: "on-band bg-band text-band-ink",
};

/**
 * A full-width band of the bill. The header is one line: the section's place
 * in the running order, its title in poster caps, and an annotation at the
 * far edge, all hanging from a heavy rule that draws in as the band arrives.
 */
export default function Section({
  id,
  index,
  title,
  annotation,
  tone = "paper",
  children,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`relative scroll-mt-14 py-16 md:py-24 ${TONE[tone]} ${className}`}>
      <div className="mx-auto max-w-[88rem] px-5 md:px-11">
        <div aria-hidden className="section-rule h-[3px] bg-current" />
        <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-7">
          <span
            aria-hidden
            className={`display text-[clamp(2.5rem,6.2vw,5.25rem)] ${tone === "coral" ? "text-band-ink" : "text-coral"}`}
          >
            <Words text={String(index).padStart(2, "0")} />
          </span>
          <h2 className="display text-[clamp(2.5rem,6.2vw,5.25rem)]">
            <Words text={title} />
          </h2>
          {annotation ? (
            <p className="col-start-2 mt-2 text-[0.9375rem] font-semibold tracking-[0.02em] md:col-start-3 md:mt-0">
              {annotation}
            </p>
          ) : null}
        </div>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}
