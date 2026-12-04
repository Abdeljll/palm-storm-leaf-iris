import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Terminal } from "@/components/motion";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const { t } = useI18n();
  const ticker = `${t.footer.index}  ·  MONTRÉAL  ·  ${t.rack.live}  ·  `;

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="lab-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="scanline pointer-events-none absolute" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-5 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <p className="boot font-mono text-xs text-primary">{t.hero.kicker}</p>
            <h1 className="boot boot-1 mt-4 max-w-xl text-4xl font-medium tracking-tight sm:text-6xl sm:leading-none">
              {t.hero.titleLead} <span className="text-primary">{t.hero.titleEm}</span>
            </h1>
            <p className="boot boot-2 mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.hero.lede}</p>
            <div className="boot boot-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/atelier"
                className="inline-flex h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-fg hover:opacity-90"
              >
                {t.hero.primary}
              </Link>
              <Link
                to="/services"
                className="inline-flex h-12 items-center justify-center border border-border px-5 text-sm hover:border-primary"
              >
                {t.hero.secondary}
              </Link>
            </div>
            <dl className="boot boot-4 mt-10 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
              {t.facts.map((fact) => (
                <div key={fact.k} className="bg-bg px-4 py-3">
                  <dt className="font-mono text-xs text-muted">{fact.k}</dt>
                  <dd className="mt-1 text-sm">{fact.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="boot boot-2 frame border border-border bg-surface lg:col-span-5">
            <div className="flex items-center justify-between border-b border-border px-4 py-3 font-mono text-xs text-muted">
              <span>{t.rack.title}</span>
              <span className="inline-flex items-center gap-2 text-primary">
                <span className="led size-2 bg-primary" aria-hidden="true" />
                {t.rack.live}
              </span>
            </div>
            <ul>
              {t.rack.rows.map((row, index) => (
                <li key={row.id} className="border-b border-border last:border-b-0">
                  <Link
                    to="/services"
                    hash={row.hash}
                    className={`row-link boot boot-${index + 3} grid grid-cols-12 items-center gap-3 px-4 py-5 hover:bg-raised`}
                  >
                    <span className="col-span-2 font-mono text-xs text-primary">{row.index}</span>
                    <span className="col-span-8">
                      <span className="block text-sm font-medium">{row.name}</span>
                      <span className="mt-1 block text-sm text-muted">{row.line}</span>
                    </span>
                    <ArrowRight className="arrow col-span-2 size-4 justify-self-end text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
            <Terminal text={t.hero.terminal} />
          </div>
        </div>
      </section>

      <div className="ticker border-b border-border py-3" aria-hidden="true">
        <div className="ticker-track font-mono text-xs text-muted">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex">
              {Array.from({ length: 6 }, (_, index) => (
                <span key={index} className="px-4">
                  {ticker}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="border-b border-border">
        <div className="view-in mx-auto max-w-6xl px-5 py-14">
          <p className="font-mono text-xs text-primary">{t.homeServices.kicker}</p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">{t.homeServices.title}</h2>
        </div>
        <ul>
          {t.blocks.map((block) => (
            <li key={block.id} className="border-t border-border">
              <Link
                to="/services"
                hash={block.id}
                className="row-link view-in mx-auto grid max-w-6xl gap-4 px-5 py-8 hover:bg-surface sm:grid-cols-12 sm:items-start"
              >
                <span className="font-mono text-sm text-primary sm:col-span-1">{block.index}</span>
                <span className="sm:col-span-4">
                  <span className="block text-2xl font-medium">{block.name}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted">{block.promise}</span>
                </span>
                <ul className="space-y-2 text-sm sm:col-span-6">
                  {block.items.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="led mt-2 size-1 shrink-0 bg-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <ArrowRight className="arrow hidden size-4 text-muted sm:col-span-1 sm:block sm:justify-self-end" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="view-in">
            <p className="font-mono text-xs text-primary">{t.method.kicker}</p>
            <h2 className="mt-3 max-w-xl text-3xl font-medium tracking-tight">{t.method.title}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{t.method.lede}</p>
          </div>
          <ol className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {t.method.steps.map((step, index) => (
              <li key={step.n} className="view-in bg-bg p-5" style={{ animationDelay: `${index * 80}ms` }}>
                <p className="font-mono text-xs text-primary">{step.n}</p>
                <h3 className="mt-3 text-lg font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="view-in mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-primary">{t.founder.kicker}</p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight">{t.founder.title}</h2>
            <p className="mt-2 text-sm text-primary">{t.founder.role}</p>
          </div>
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-muted">{t.founder.lede}</p>
            <Link to="/apropos" className="row-link mt-6 inline-flex items-center gap-2 text-sm text-fg hover:text-primary">
              {t.founder.cta}
              <ArrowRight className="arrow size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="view-in flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-primary">{t.teaser.kicker}</p>
              <h2 className="mt-3 text-3xl font-medium tracking-tight">{t.teaser.title}</h2>
              <p className="mt-3 text-sm text-muted">{t.teaser.note}</p>
            </div>
            <Link to="/tarifs" className="row-link inline-flex items-center gap-2 text-sm hover:text-primary">
              {t.teaser.cta}
              <ArrowRight className="arrow size-4" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-px border border-border bg-border md:grid-cols-3">
            {t.teaser.items.map((item, index) => (
              <li key={item.id} className="view-in bg-surface p-6" style={{ animationDelay: `${index * 90}ms` }}>
                <p className="font-mono text-xs text-muted">{item.name}</p>
                <p className="mt-3 text-2xl font-medium text-primary">{item.price}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="view-in mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-medium tracking-tight">{t.band.title}</h2>
            <p className="mt-3 max-w-xl text-muted">{t.band.lede}</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to="/atelier"
              className="inline-flex h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-fg"
            >
              {t.band.primary}
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-12 items-center justify-center border border-border px-5 text-sm hover:border-primary"
            >
              {t.band.secondary}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}