import Link from "next/link";
import { projectsIn } from "@/content/projects";
import { site } from "@/content/site";
import { FifiCall } from "./FifiCall";

export function Hero() {
  const [grocery, fifi] = projectsIn("product");

  return (
    <section className="hero shell grid items-center gap-14 pb-10 pt-10 md:pt-16 lg:grid-cols-[1fr_340px] lg:gap-10 lg:pb-16">
      <div>
        <p className="status-sticker settle">
          <span className="status-dot" aria-hidden="true" /> Open to work · remote, AU hours
        </p>
        <p className="display settle settle-2 mt-8 text-[clamp(1.3rem,2.4vw,1.7rem)] font-semibold text-[var(--ink-2)]">
          Hi! I&rsquo;m
        </p>
        <h1 className="display settle settle-2 text-[clamp(3rem,8.4vw,6.2rem)] font-extrabold leading-[0.88] tracking-[-0.045em]">
          Yancie Troy <span className="name-gradient">Saludo.</span>
        </h1>
        <p className="settle settle-3 mt-7 max-w-[44ch] text-[clamp(1.1rem,2vw,1.3rem)] leading-relaxed text-[var(--ink-2)]">
          Product designer who also builds. I designed, built and grew{" "}
          <Link href={`/work/${grocery.slug}/`} className="pill-link" style={{ "--pill": grocery.theme.accent } as React.CSSProperties}>
            {grocery.name}
          </Link>{" "}
          to 30,000+ users, and shipped{" "}
          <Link href={`/work/${fifi.slug}/`} className="pill-link" style={{ "--pill": fifi.theme.accent } as React.CSSProperties}>
            {fifi.name}
          </Link>{" "}
          to the App Store. Before that, three years of B2B SaaS at Velaro and GrowthBox.
        </p>
        <div className="settle settle-4 mt-9 flex flex-wrap items-center gap-3">
          <Link href="/#work" className="button button-solid">See work ↓</Link>
          <Link href="/resume/" className="button button-line">Résumé</Link>
          <a href={`mailto:${site.email}`} className="button button-line">Email me</a>
        </div>
        <p className="label settle settle-4 mt-8 text-[var(--ink-3)]">
          <span className="hidden lg:inline">Psst. Someone&rsquo;s calling →</span>
          <span className="lg:hidden">Psst. Someone&rsquo;s calling ↓</span>
        </p>
      </div>
      <div className="settle settle-3">
        <FifiCall />
      </div>
    </section>
  );
}
