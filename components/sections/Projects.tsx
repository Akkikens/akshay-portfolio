import Section from "@/components/ui/Section";
import Lens from "@/components/motion/Lens";
import Frame from "@/components/ui/Frame";
import { FRAME_START } from "@/lib/frames";
import { sectionById, projects, type Project } from "@/lib/content";

const section = sectionById("projects");

/** Tech as one plain line; the stack is a fact, not a row of badges. */
function TechLine({ tech }: { tech: string[] }) {
  return <p className="t-note text-ink-faint">{tech.join(" / ")}</p>;
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.github && !project.live) return null;
  return (
    <div className="flex flex-wrap gap-x-6 font-semibold">
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name}: view source on GitHub`}
          className="inline-flex min-h-[44px] items-center"
        >
          <span className="link-sweep">Source</span>
        </a>
      ) : null}
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name}: view live`}
          className="inline-flex min-h-[44px] items-center"
        >
          <span className="link-sweep">Live</span>
        </a>
      ) : null}
    </div>
  );
}

/**
 * A featured project: the capture in a numbered frame at the full column
 * width, then the title and stack beside the description and links.
 */
function FeaturedProject({ project, n }: { project: Project; n: number }) {
  return (
    <article className="entry flex flex-col gap-8">
      {project.image ? (
        <Frame n={n} label={project.name}>
          <Lens
            src={project.image.src}
            under={project.image.print}
            alt={`${project.name} screenshot`}
            width={project.image.width}
            height={project.image.height}
            className="aspect-video rounded-[10px] border border-line-bright bg-raised"
            imgClassName="object-cover"
          />
        </Frame>
      ) : null}

      <div className="grid gap-x-10 gap-y-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="flex flex-col gap-2">
          <h3 className="t-h3">{project.name}</h3>
          <TechLine tech={project.tech} />
        </div>
        <div className="flex flex-col gap-3">
          <p className="max-w-[65ch]">{project.description}</p>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

/** The rest: h3, description, stack and links under a rule. */
function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className="rule-row flex flex-col gap-3 pb-8 pt-6">
      <h3 className="t-h3">{project.name}</h3>
      <p>{project.description}</p>
      <TechLine tech={project.tech} />
      <ProjectLinks project={project} />
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <Section id={section.id} title={section.title}>
      <div className="flex flex-col gap-24">
        {featured.map((project, i) => (
          <FeaturedProject key={project.name} project={project} n={FRAME_START.projects + i} />
        ))}
      </div>
      <div className="mt-24 grid gap-x-10 xl:grid-cols-2">
        {rest.map((project) => (
          <ProjectEntry key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
