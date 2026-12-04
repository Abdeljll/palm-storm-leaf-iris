import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { ArrowUp, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { EMAIL } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { Aurora, ThemeToggle } from "@/components/fx";

const NAV = [
  { to: "/services", key: "services" },
  { to: "/atelier", key: "atelier" },
  { to: "/realisations", key: "work" },
  { to: "/tarifs", key: "pricing" },
  { to: "/apropos", key: "about" },
  { to: "/contact", key: "contact" },
] as const;

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="adev-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--c-cyan)" />
          <stop offset="0.5" stopColor="var(--c-violet)" />
          <stop offset="1" stopColor="var(--c-pink)" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="37" height="37" rx="11" fill="none" stroke="url(#adev-g)" strokeWidth="3" />
      <path d="M11 28 L18 12 L25 28 M14 22 H22" fill="none" stroke="url(#adev-g)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27 15 l4 5 -4 5" fill="none" stroke="var(--c-lime)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#contenu"
      className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-fg"
    >
      {t.skip}
    </a>
  );
}

export function Header() {
  const { t, x, lang, setLang } = useI18n();
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": t.titles.home,
      "/services": t.titles.services,
      "/atelier": t.titles.atelier,
      "/realisations": t.titles.work,
      "/tarifs": t.titles.pricing,
      "/apropos": t.titles.about,
      "/contact": t.titles.contact,
    };
    document.title = titles[path] ?? t.titles.home;
  }, [path, t]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3">
      <div
        className={cn(
          "glass mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 rounded-full border px-3 pl-4 transition-all duration-500",
          scrolled ? "border-border shadow-[0_10px_40px_-20px_rgba(0,0,0,0.5)]" : "border-transparent",
        )}
      >
        <Link to="/" className="group flex items-center gap-2.5">
          <Logo className="floaty size-9" />
          <span className="leading-none">
            <span className="glitch block text-lg font-bold tracking-tight" data-text="Adev">
              Adev
            </span>
            <MtlClock />
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principale">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className="nav-link text-sm text-muted hover:text-fg">
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle labels={x.theme} />
          <div className="hidden h-11 overflow-hidden rounded-full border border-border font-mono text-xs sm:flex">
            {(["fr", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={cn(
                  "h-11 px-3 uppercase",
                  lang === code ? "grad-bg text-white" : "text-muted hover:text-fg",
                )}
              >
                {code}
              </button>
            ))}
          </div>
          <Link to="/atelier" className="btn btn-primary hidden h-11 md:inline-flex">
            {t.nav.ticket}
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border lg:hidden"
            aria-expanded={open}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative size-5">
              <Menu className={cn("icon-swap absolute inset-0", open ? "icon-off" : "icon-on")} />
              <X className={cn("icon-swap absolute inset-0", open ? "icon-on" : "icon-off")} />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          className="menu-in glass mx-auto mt-2 max-w-6xl rounded-3xl border border-border px-5 py-3 lg:hidden"
          aria-label="Mobile"
        >
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex h-12 items-center border-b border-border text-base text-fg last:border-b-0 data-[status=active]:text-primary"
            >
              {t.nav[item.key]}
            </Link>
          ))}
          <div className="mt-3 flex items-center gap-3">
            <div className="flex h-11 overflow-hidden rounded-full border border-border font-mono text-xs sm:hidden">
              {(["fr", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                  className={cn("h-11 px-4 uppercase", lang === code ? "grad-bg text-white" : "text-muted")}
                >
                  {code}
                </button>
              ))}
            </div>
            <Link to="/atelier" className="btn btn-primary flex-1">
              {t.nav.ticket}
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function MtlClock() {
  const [label, setLabel] = useState("--:--");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Toronto",
      }).format(new Date());
    setLabel(format());
    const id = window.setInterval(() => setLabel(format()), 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-muted tabular-nums">
      <span className="led inline-block size-1.5 rounded-full bg-lime text-lime" />
      {label} MTL
    </span>
  );
}

export function Footer() {
  const { t } = useI18n();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative z-[1] mt-10 overflow-hidden border-t border-border">
      <div className="grad-bg anim h-px opacity-80" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <Logo className="size-9" />
            <p className="text-xl font-bold">Adev</p>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{t.footer.blurb}</p>
          <div className="mt-5 flex gap-2">
            {[
              { href: "https://github.com/Abdeljll", icon: Github, label: "GitHub" },
              { href: "https://www.linkedin.com/in/jalal-abdelaziz/", icon: Linkedin, label: "LinkedIn" },
              { href: `mailto:${EMAIL}`, icon: Mail, label: "E-mail" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted transition hover:-translate-y-1 hover:border-primary hover:text-primary"
              >
                <s.icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="font-mono text-xs text-cyan">{t.footer.nav}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-muted transition hover:pl-1 hover:text-fg">
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs text-pink">{t.footer.visit}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a className="text-muted hover:text-fg" href="https://abdelazizjalal.dev">
                abdelazizjalal.dev
              </a>
            </li>
            <li>
              <a className="text-muted hover:text-fg" href="https://abdelazizjalalv2.netlify.app">
                Portfolio V2
              </a>
            </li>
            <li>
              <a className="text-muted hover:text-fg" href="https://github.com/Abdeljll">
                GitHub
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs text-lime">{t.footer.direct}</p>
          <a className="mt-3 block text-sm break-all text-fg hover:text-primary" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <p className="mt-2 text-sm text-muted">Montréal, QC</p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <p className="grad-text anim font-bold">{t.footer.index}</p>
        </div>
      </div>
      <button
        type="button"
        aria-label="Haut de page"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "btn-primary fixed right-4 bottom-20 z-40 inline-flex size-12 items-center justify-center rounded-full text-white transition-all duration-500",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
        )}
      >
        <ArrowUp className="size-5" />
      </button>
    </footer>
  );
}

export function PageTransition() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  return (
    <div key={path} className="page-in">
      <Outlet />
    </div>
  );
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede: string }) {
  return (
    <header className="relative overflow-hidden">
      <Aurora />
      <div className="lab-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <p className="boot chip inline-flex items-center gap-2 bg-surface/60 text-cyan">
          <span className="led inline-block size-1.5 rounded-full bg-cyan text-cyan" />
          {kicker}
        </p>
        <h1 className="boot boot-1 mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          <span className="grad-text anim">{title}</span>
        </h1>
        <p className="boot boot-2 mt-5 max-w-2xl text-lg leading-relaxed text-muted">{lede}</p>
      </div>
    </header>
  );
}

export function NotFoundPage() {
  const { t } = useI18n();
  return (
    <div className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center overflow-hidden px-5 py-20">
      <Aurora />
      <p className="relative font-mono text-xs text-pink">{t.notFound.kicker}</p>
      <p className="glitch grad-text anim relative mt-2 text-8xl font-bold sm:text-9xl" data-text="404">
        404
      </p>
      <h1 className="relative mt-4 max-w-xl text-3xl font-bold tracking-tight">{t.notFound.title}</h1>
      <p className="relative mt-4 max-w-lg text-muted">{t.notFound.lede}</p>
      <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn btn-primary">
          {t.notFound.home}
        </Link>
        <Link to="/atelier" className="btn btn-ghost">
          {t.notFound.ticket}
        </Link>
      </div>
    </div>
  );
}
