import { projectsIn } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";

export function WorkSection() {
  return (
    <div id="work">
      <section className="shell py-14 md:py-20" aria-labelledby="apps-title">
        <h2 id="apps-title" className="section-title">My own apps</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {projectsIn("product").map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="shell py-14 md:py-20" aria-labelledby="b2b-title">
        <h2 id="b2b-title" className="section-title">Product design for B2B teams</h2>
        <p className="mt-3 max-w-[60ch] text-[var(--ink-2)]">
          Complex tools people configure: chatbot and workflow builders, inboxes, dashboards. Designed with engineers in the room and
          followed through to release.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {projectsIn("work").map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>
    </div>
  );
}
