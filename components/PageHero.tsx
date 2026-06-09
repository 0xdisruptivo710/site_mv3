import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  crumbs?: Crumb[];
};

export function PageHero({ eyebrow, title, description, crumbs }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-navy pb-16 pt-36 text-white">
      <div className="bg-grid-dark absolute inset-0 opacity-60" />
      <div
        className="pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full bg-royal/20 blur-[120px]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-[1320px] px-5 lg:px-8">
        {crumbs && crumbs.length > 0 && (
          <nav className="mb-6 flex items-center gap-1.5 text-sm text-slate-400">
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5" />}
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-slate-300">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <Reveal>
          {eyebrow && (
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-royal-300">
              <span className="h-2 w-2 rounded-full bg-royal-300" />
              {eyebrow}
            </span>
          )}
          <h1 className="text-fluid-h2 max-w-3xl font-bold tracking-tight">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg text-slate-300">{description}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
