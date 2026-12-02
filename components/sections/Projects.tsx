import Section from "@/components/ui/Section";
import Lens from "@/components/motion/Lens";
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

/** A featured project: the capture through the lens beside the write-up, alternating sides. */
function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <article className="entry grid items-start gap-x-10 gap-y-6 lg:grid-cols-12">
      {project.image ? (
        <Lens
          src={project.image.src}
          under={project.image.print}
          alt={`${project.name} screenshot`}
          width={project.image.width}
          height={project.image.height}
          className={`aspect-video rounded-[10px] border border-line-bright bg-raised lg:col-span-7 ${
            reversed ? "lg:order-2" : ""
          }`}
          imgClassName="object-cover"
        />
      ) : null}

      <div className="flex flex-col gap-3 lg:col-span-5">
        <h3 className="t-h3">{project.name}</h3>
        <p>{project.description}</p>
        <TechLine tech={project.tech} />
        <ProjectLinks project={project} />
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
      <div className="flex flex-col gap-16">
        {featured.map((project, i) => (
          <FeaturedProject key={project.name} project={project} index={i} />
        ))}
      </div>
      <div className="mt-16 grid gap-x-10 xl:grid-cols-2">
        {rest.map((project) => (
          <ProjectEntry key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
