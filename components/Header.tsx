"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingBag, MessageCircle, ExternalLink } from "lucide-react";
import { Logo } from "@/components/Logo";
import { nav, site, whatsappLink } from "@/lib/site";

const desktopNav = nav.filter(
  (n) => n.href !== "/" && n.href !== "/trabalhe-conosco",
);

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "glass-panel border-slate-200/70"
            : "border-transparent bg-white/0"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-5 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3" aria-label="Grupo MV3 — início">
            <Logo variant="badge" height={30} />
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-royal sm:block">
              {site.tagline}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 lg:flex">
            {desktopNav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? "text-royal"
                      : "text-slate-600 hover:text-royal"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={site.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-royal/40 hover:bg-royal/5"
            >
              <ShoppingBag className="h-4 w-4" />
              Loja
            </a>
            <a
              href={whatsappLink("Olá! Vim pelo site da MV3.")}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-pulse inline-flex items-center gap-2 rounded-full bg-wa px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-wa/30 transition-transform hover:scale-[1.03]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-b border-slate-200 bg-white px-5 pb-6 pt-2 shadow-xl lg:hidden">
          <nav className="flex flex-col">
            {nav
              .filter((n) => n.href !== "/")
              .map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`border-b border-slate-100 py-3 text-base font-medium ${
                      active ? "text-royal" : "text-slate-700"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            <a
              href={site.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between border-b border-slate-100 py-3 text-base font-medium text-slate-700"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" /> Loja online
              </span>
              <ExternalLink className="h-4 w-4 text-slate-400" />
            </a>
          </nav>
          <a
            href={whatsappLink("Olá! Vim pelo site da MV3.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-wa py-3.5 font-semibold text-white"
          >
            <MessageCircle className="h-5 w-5" />
            Falar no WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
