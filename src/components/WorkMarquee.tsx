import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/projects";

/** A slow belt of screens under the hero, each on its product's own color. Pauses on hover. */
export function WorkMarquee() {
  // GroceryBudget is already the hero, and the earlier work is too rough for the first screen.
  const hidden = ["grocerybudget", "earlier-work"];
  const tiles = projects.filter((project) => !hidden.includes(project.slug)).flatMap((project) => {
    const shots = [project.cover, ...(project.preview ?? project.gallery.filter((s) => !s.wide && !s.phone)).slice(0, 1)];
    return shots.map((shot) => ({ project, shot }));
  });

  return (
    <section aria-label="A strip of screens from my work" className="marquee mt-4">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="marquee-group" aria-hidden={copy === 1 ? true : undefined}>
            {tiles.map(({ project, shot }) => (
              <Link
                key={`${copy}-${shot.src}`}
                href={`/work/${project.slug}/`}
                tabIndex={copy === 1 ? -1 : undefined}
                className="marquee-tile"
                style={{ background: project.group === "product" ? project.theme.bg : project.theme.soft }}
              >
                <Image src={shot.src} alt={copy === 0 ? shot.alt : ""} fill sizes="420px" className={shot.bleed ? "object-cover" : "object-contain p-4"} />
                <span className="marquee-name">{project.name}</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
