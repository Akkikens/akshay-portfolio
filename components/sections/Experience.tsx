"use client";

import { useState } from "react";
import Section from "@/components/ui/Section";
import { jobs, sectionById, type Job } from "@/lib/content";

const section = sectionById("experience");

/** Plus that becomes a minus: one square stroke, no rotation. */
function ToggleMark({ expanded }: { expanded: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" width="16" height="16" fill="none" className="shrink-0">
      <path d={expanded ? "M2 8h12" : "M2 8h12M8 2v12"} stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

type JobRowProps = {
  job: Job;
  index: number;
  expanded: boolean;
  onToggle: () => void;
};

/** One engagement on the bill: dates, the company in poster caps, the role, and its detail. */
function JobRow({ job, index, expanded, onToggle }: JobRowProps) {
  const panelId = `experience-panel-${index}`;
  const buttonId = `experience-toggle-${index}`;

  return (
    <div className="rule-row grid gap-x-9 gap-y-3 py-6 md:grid-cols-[11rem_minmax(0,1fr)] md:py-7">
      <p className="pt-1 text-[0.9375rem] font-bold">{job.period}</p>

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
          <h3 className="display text-[clamp(2rem,3.6vw,3rem)]">
            {job.url ? (
              <a href={job.url} target="_blank" rel="noopener noreferrer" className="link-sweep">
                {job.company}
              </a>
            ) : (
              job.company
            )}
          </h3>
          <p className="text-[0.9375rem] font-semibold text-ink-faint">{job.location}</p>
        </div>
        <p className="mt-2 text-[1.125rem] font-semibold">{job.title}</p>

        <button
          type="button"
          id={buttonId}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={onToggle}
          className="-ml-2 mt-3 inline-flex min-h-[44px] items-center gap-2.5 px-2 text-[0.9375rem] font-bold hover:bg-ink hover:text-void"
        >
          <ToggleMark expanded={expanded} />
          {expanded ? "Hide details" : "Show details"}
        </button>

        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          // Collapsed rows stay in the DOM; inert takes the bullets out of the
          // accessibility tree and focus order so aria-expanded tells the truth.
          inert={!expanded}
          className={`grid transition-[grid-template-rows] duration-300 [transition-timing-function:var(--ease-house)] ${
            expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="max-w-[72ch] list-disc space-y-2 pb-1 pl-5 pt-3 text-ink-dim marker:text-coral">
              {job.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Career history, newest first, as ruled rows. The current role opens by default. */
export default function Experience() {
  const [expanded, setExpanded] = useState<boolean[]>(() => jobs.map((_, i) => i === 0));

  const toggle = (index: number) => {
    setExpanded((prev) => prev.map((value, i) => (i === index ? !value : value)));
  };

  return (
    <Section {...section}>
      <div className="border-b border-line-bright">
        {jobs.map((job, index) => (
          <JobRow
            key={job.company}
            job={job}
            index={index}
            expanded={expanded[index]}
            onToggle={() => toggle(index)}
          />
        ))}
      </div>
    </Section>
  );
}
