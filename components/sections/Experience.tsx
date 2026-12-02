"use client";

import { useState } from "react";
import Section from "@/components/ui/Section";
import { jobs, sectionById, type Job } from "@/lib/content";

const section = sectionById("experience");

/** Plus that becomes a minus: one square stroke, no rotation. */
function ToggleMark({ expanded }: { expanded: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" width="14" height="14" fill="none" className="shrink-0">
      <path d={expanded ? "M2 8h12" : "M2 8h12M8 2v12"} stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function Bullets({ bullets }: { bullets: string[] }) {
  return (
    <ul className="max-w-[65ch] list-disc space-y-2 pl-5 marker:text-coral">
      {bullets.map((bullet, i) => (
        <li key={i}>{bullet}</li>
      ))}
    </ul>
  );
}

type JobEntryProps = {
  job: Job;
  index: number;
  current: boolean;
  expanded: boolean;
  onToggle: () => void;
};

/** One job: company and period, title and location, then its bullets. */
function JobEntry({ job, index, current, expanded, onToggle }: JobEntryProps) {
  const panelId = `experience-panel-${index}`;
  const buttonId = `experience-toggle-${index}`;

  return (
    <div className="rule-row py-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="t-h3">
          {job.url ? (
            <a href={job.url} target="_blank" rel="noopener noreferrer" className="link-sweep">
              {job.company}
            </a>
          ) : (
            job.company
          )}
        </h3>
        <p className="t-note text-ink-faint">{job.period}</p>
      </div>
      <p className="t-note mt-1 text-ink-faint">
        {job.title} · {job.location}
      </p>

      {current ? (
        <div className="mt-4">
          <Bullets bullets={job.bullets} />
        </div>
      ) : (
        <>
          <button
            type="button"
            id={buttonId}
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={onToggle}
            className="t-note -ml-2 mt-2 inline-flex min-h-[44px] items-center gap-2 px-2 font-semibold text-ink-dim hover:text-ink"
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
              <div className="pb-1 pt-2">
                <Bullets bullets={job.bullets} />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/** Career history, newest first. The current role is open; the rest open on request. */
export default function Experience() {
  const [expanded, setExpanded] = useState<boolean[]>(() => jobs.map(() => false));

  const toggle = (index: number) => {
    setExpanded((prev) => prev.map((value, i) => (i === index ? !value : value)));
  };

  return (
    <Section id={section.id} title={section.title}>
      <div className="border-b border-line-bright">
        {jobs.map((job, index) => (
          <JobEntry
            key={job.company}
            job={job}
            index={index}
            current={index === 0}
            expanded={expanded[index]}
            onToggle={() => toggle(index)}
          />
        ))}
      </div>
    </Section>
  );
}
