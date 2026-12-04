import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { EMAIL } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/cn";

const NAV = [
  { to: "/services", key: "services" },
  { to: "/atelier", key: "atelier" },
  { to: "/realisations", key: "work" },
  { to: "/tarifs", key: "pricing" },
  { to: "/apropos", key: "about" },
  { to: "/contact", key: "contact" },
] as const;

export function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#contenu"
      className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-fg"
    >
      {t.skip}
    </a>
  );
}

export function Header() {
  const { t, lang, setLang } = useI18n();
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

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
    <header className="sticky top-0 z-30 border-b border-border bg-bg/95">
      <div className="amber-bar h-0.5 bg-primary" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <Link to="/" className="flex items-center gap-3">
          <img src="/favicon.svg" alt="" width={36} height={36} className="mark size-9" />
          <span className="leading-none">
            <span className="block text-base font-semibold tracking-wide">ADEV</span>
            <MtlClock />
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Principale">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nav-link text-sm text-muted hover:text-fg data-[status=active]:text-primary"
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex h-11 border border-border font-mono text-xs">
            {(["fr", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={cn(
                  "h-11 px-3 uppercase",
                  lang === code ? "bg-primary text-primary-fg" : "text-muted hover:text-fg",
                )}
              >
                {code}
              </button>
            ))}
          </div>
          <Link
            to="/atelier"
            className="hidden h-11 items-center bg-primary px-4 text-sm font-medium text-primary-fg hover:opacity-90 sm:inline-flex"
          >
            {t.nav.ticket}
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center border border-border lg:hidden"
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
        <nav className="menu-in border-t border-border bg-bg px-5 py-3 lg:hidden" aria-label="Mobile">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex h-12 items-center border-b border-border text-base text-fg last:border-b-0 data-[status=active]:text-primary"
            >
              {t.nav[item.key]}
            </Link>
          ))}
          <Link
            to="/atelier"
            className="mt-3 flex h-12 items-center justify-center bg-primary text-sm font-medium text-primary-fg"
          >
            {t.nav.ticket}
          </Link>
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

  return <span className="mt-1 block font-mono text-xs text-muted tabular-nums">{label} MTL</span>;
}

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="text-base font-semibold tracking-wide">ADEV</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{t.footer.blurb}</p>
        </div>
        <div>
          <p className="font-mono text-xs text-primary">{t.footer.nav}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-muted hover:text-fg">
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs text-primary">{t.footer.visit}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a className="text-muted hover:text-fg" href="https://abdelazizjalal.dev">
                abdelazizjalal.dev
              </a>
            </li>
            <li>
              <a className="text-muted hover:text-fg" href="https://github.com/Abdeljll">
                GitHub
              </a>
            </li>
            <li>
              <a className="text-muted hover:text-fg" href="https://www.linkedin.com/in/jalal-abdelaziz/">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs text-primary">{t.footer.direct}</p>
          <a className="mt-3 block text-sm text-fg hover:text-primary" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <p className="mt-2 text-sm text-muted">Montréal</p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.rights}</p>
          <p>{t.footer.index}</p>
        </div>
      </div>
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

export function PageIntro({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <p className="boot font-mono text-xs text-primary">{kicker}</p>
        <h1 className="boot boot-1 mt-4 max-w-3xl text-4xl font-medium tracking-tight sm:text-5xl">{title}</h1>
        <p className="boot boot-2 mt-5 max-w-2xl text-lg leading-relaxed text-muted">{lede}</p>
      </div>
    </header>
  );
}

export function NotFoundPage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col justify-center px-5 py-20">
      <p className="font-mono text-xs text-primary">{t.notFound.kicker}</p>
      <h1 className="mt-4 max-w-xl text-4xl font-medium tracking-tight">{t.notFound.title}</h1>
      <p className="mt-4 max-w-lg text-muted">{t.notFound.lede}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-fg"
        >
          {t.notFound.home}
        </Link>
        <Link
          to="/atelier"
          className="inline-flex h-12 items-center justify-center border border-border px-5 text-sm"
        >
          {t.notFound.ticket}
        </Link>
      </div>
    </div>
  );
}
