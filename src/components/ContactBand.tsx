import { site } from "@/content/site";
import { HireForm } from "./HireForm";

export function ContactBand() {
  return (
    <section id="contact" className="shell py-14 md:py-20" aria-labelledby="contact-title">
      <h2 id="contact-title" className="section-title">Contact</h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="card flex flex-col p-6 md:p-10">
          <p className="display max-w-[16ch] text-[clamp(1.9rem,4.4vw,3rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
            Hiring? I&rsquo;d love to hear about the role.
          </p>
          <p className="mt-4 max-w-[40ch] text-[var(--ink-2)]">I&rsquo;m looking for a full-time product design or design engineering role. I work remote from the Philippines (UTC+8) and fit around your team, whether that&rsquo;s Australia, Asia, Europe or the US.</p>
          <a href={`mailto:${site.email}`} className="link mt-6 inline-block break-all text-[clamp(1.05rem,2.2vw,1.35rem)] font-semibold">
            {site.email}
          </a>
          <div className="label mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-10 text-[var(--ink-3)]">
            <a className="hover:text-[var(--ink)]" href={site.linkedin}>LinkedIn ↗</a>
            <a className="hover:text-[var(--ink)]" href={site.dribbble}>Dribbble ↗</a>
            {site.resumes.map((resume) => (
              <a key={resume.href} className="hover:text-[var(--ink)]" href={resume.href}>{resume.label} ↓</a>
            ))}
          </div>
        </div>
        <HireForm />
      </div>
    </section>
  );
}
