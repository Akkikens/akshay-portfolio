import Section from "@/components/ui/Section";
import { sectionById, projects, type Project } from "@/lib/content";

const section = sectionById("projects");

/** Tech as one plain line; the stack is a fact, not a row of badges. */
function TechLine({ tech }: { tech: string[] }) {
  return <p className="text-[0.9375rem] font-semibold text-ink-faint">{tech.join(" / ")}</p>;
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.github && !project.live) return null;
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1 font-bold">
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name}: view source on GitHub`}
          className="link-sweep inline-flex min-h-[44px] items-center"
        >
          Source
        </a>
      ) : null}
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name}: view live`}
          className="link-sweep inline-flex min-h-[44px] items-center"
        >
          Live
        </a>
      ) : null}
    </div>
  );
}

/** Featured projects: a capture at full column width beside the write-up, alternating sides. */
function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <article className="rule-row grid items-start gap-x-11 gap-y-6 py-9 md:grid-cols-2 md:py-11">
      {project.image ? (
        <div className={`curtain overflow-hidden border border-ink ${reversed ? "md:order-2" : ""}`}>
          <img
            src={project.image.src}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            alt={`${project.name} screenshot`}
            className="block aspect-video h-auto w-full object-cover"
          />
        </div>
      ) : null}

      <div className="flex flex-col gap-4">
        <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-[1.12] tracking-[-0.02em]">
          {project.name}
        </h3>
        <p className="max-w-[64ch] text-ink-dim">{project.description}</p>
        <TechLine tech={project.tech} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

/** The rest: one ruled row each. */
function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="rule-row grid gap-x-9 gap-y-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto]">
      <h3 className="text-[1.25rem] font-bold leading-[1.2] tracking-[-0.01em]">{project.name}</h3>
      <div className="flex flex-col gap-2">
        <p className="max-w-[64ch] text-ink-dim">{project.description}</p>
        <TechLine tech={project.tech} />
      </div>
      <ProjectLinks project={project} />
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <Section {...section}>
      <div className="border-b border-line-bright">
        {featured.map((project, i) => (
          <FeaturedProject key={project.name} project={project} index={i} />
        ))}
        {rest.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
