import Link from "next/link";
import { site } from "@/content/site";

const nav = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about", wide: true },
  { label: "Résumé", href: "/resume/", wide: true },
];

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-30">
      <div className="shell flex items-center justify-between gap-3 py-3.5">
        <Link href="/" className="label flex items-center gap-2 whitespace-nowrap font-medium text-[var(--ink)]">
          <span className="logo-mark" aria-hidden="true">YT</span>
          Yancie Troy<span className="hidden sm:inline"> Saludo</span>
        </Link>
        <nav aria-label="Primary" className="label flex items-center whitespace-nowrap text-[var(--ink-3)]">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={`rounded-md px-2 py-2 transition-colors hover:text-[var(--ink)] sm:px-3 ${"wide" in item ? "hidden sm:inline" : ""}`}>
              {item.label}
            </Link>
          ))}
          <a href={`mailto:${site.email}`} className="talk-pill ml-2">Let&rsquo;s talk</a>
        </nav>
      </div>
    </header>
  );
}
