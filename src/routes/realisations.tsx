import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/shell";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/realisations")({
  component: WorkPage,
});

function WorkPage() {
  const { t } = useI18n();

  return (
    <>
      <PageIntro kicker={t.workPage.kicker} title={t.workPage.title} lede={t.workPage.lede} />
      {t.cases.map((item) => (
        <article key={item.index} className="view-in border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-primary">{item.index}</p>
              <h2 className="mt-3 text-3xl font-medium tracking-tight">{item.title}</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {item.stack.map((chip) => (
                  <li key={chip} className="border border-border px-2 py-1 font-mono text-xs text-muted">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg leading-relaxed text-muted">{item.summary}</p>
              <ul className="mt-6 space-y-3">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm">
                    <span className="mt-2 size-1 shrink-0 bg-primary" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {item.links.length > 0 ? (
                <div className="mt-6 flex flex-wrap gap-4">
                  {item.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-primary hover:text-fg"
                    >
                      {link.label}
                      <ArrowUpRight className="size-4" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </>
  );
}
