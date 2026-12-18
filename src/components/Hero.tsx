import Image from "next/image";
import Link from "next/link";
import { projectsIn, type PortfolioProject } from "@/content/projects";
import { site } from "@/content/site";
import { HeroPhones } from "./HeroPhones";

/** Each letter lifts on its own under the cursor. Screen readers get the whole word. */
function Letters({ text, from, to }: { text: string; from?: string; to?: string }) {
  // Letters are inline-blocks (so they can lift), which breaks background-clip text, so a gradient is set per letter.
  const mix = (i: number) => (from && to ? `color-mix(in oklab, ${to} ${Math.round((i / Math.max(1, text.length - 1)) * 100)}%, ${from})` : undefined);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {/* Each word stays on one line (letters are inline-blocks, so the browser could break mid-word otherwise). */}
        {text.split(" ").map((word, w, words) => {
          const offset = words.slice(0, w).join(" ").length + (w ? 1 : 0);
          return (
            <span key={w}>
              {w ? " " : null}
              <span className="inline-block whitespace-nowrap">
                {[...word].map((char, i) => <span key={i} className="lift" style={{ color: mix(offset + i) }}>{char}</span>)}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}

/** Inline product link that fills with color and pops a preview card on hover or focus. */
function PreviewPill({ project }: { project: PortfolioProject }) {
  return (
    <span className="preview-host">
      <Link href={`/work/${project.slug}/`} className="pill-link" style={{ "--pill": project.theme.accent } as React.CSSProperties}>
        {project.name}
      </Link>
      <span className="preview-card" aria-hidden="true" style={{ background: project.theme.bg }}>
        <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-[10px]">
          <Image src={project.cover.src} alt="" fill sizes="280px" className={project.cover.bleed ? "object-cover" : "object-contain p-2"} />
        </span>
        <span className="mt-2 flex items-center justify-between gap-3 px-1 pb-0.5">
          <span className="text-[0.8rem] font-semibold" style={{ color: project.theme.fg }}>{project.name}</span>
          <span className="mono text-[0.68rem] uppercase tracking-[0.08em]" style={{ color: project.theme.accent }}>{project.highlight}</span>
        </span>
      </span>
    </span>
  );
}

export function Hero() {
  const [grocery, fifi] = projectsIn("product");

  return (
    <section className="hero shell grid items-center gap-14 pb-10 pt-10 md:pt-16 lg:grid-cols-[1fr_400px] lg:gap-10 lg:pb-16">
      <div>
        <p className="status-sticker settle">
          <span className="status-dot" aria-hidden="true" /> Looking for a full-time role · remote
        </p>
        <p className="display settle settle-2 mt-8 text-[clamp(1.3rem,2.4vw,1.7rem)] font-semibold text-[var(--ink-2)]">
          Hi! I&rsquo;m
        </p>
        <h1 className="display settle settle-2 text-[clamp(3rem,8.4vw,6.2rem)] font-extrabold leading-[0.88] tracking-[-0.045em]">
          <Letters text="Yancie Troy" /> <Letters text="Saludo." from="#7fd6a0" to="#ffee98" />
        </h1>
        <p className="settle settle-3 mt-7 max-w-[44ch] text-[clamp(1.1rem,2vw,1.3rem)] leading-relaxed text-[var(--ink-2)]">
          Product designer for consumer apps and B2B SaaS. I designed and grew <PreviewPill project={grocery} /> to 30,000+ users, designed{" "}
          <PreviewPill project={fifi} /> for the App Store, and spent three years designing B2B SaaS at Velaro and GrowthBox. Now I&rsquo;m looking for a team to join full-time.
        </p>
        <div className="settle settle-4 mt-9 flex flex-wrap items-center gap-3">
          <Link href="/#work" className="button button-solid button-press">See work <span className="nudge-down">↓</span></Link>
          <Link href="/resume/" className="button button-line">Résumé</Link>
          <a href={`mailto:${site.email}`} className="button button-line">Email me <span className="nudge-up">↗</span></a>
        </div>
      </div>
      <div className="settle settle-3">
        <HeroPhones />
      </div>
    </section>
  );
}
