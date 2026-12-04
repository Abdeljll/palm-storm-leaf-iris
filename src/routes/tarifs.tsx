import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/shell";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/tarifs")({
  component: PricingPage,
});

function PricingPage() {
  const { t } = useI18n();

  return (
    <>
      <PageIntro kicker={t.pricingPage.kicker} title={t.pricingPage.title} lede={t.pricingPage.lede} />
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 lg:grid-cols-3">
        {t.plans.map((plan) => (
          <section key={plan.id} className="lift border border-border bg-surface">
            <header className="border-b border-border px-5 py-5">
              <h2 className="text-2xl font-medium">{plan.name}</h2>
              <p className="mt-2 text-sm text-muted">{plan.lede}</p>
            </header>
            <ul>
              {plan.lines.map((line) => (
                <li key={line.name} className="border-b border-border px-5 py-4 last:border-b-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-sm font-medium">{line.name}</p>
                    <p className="shrink-0 font-mono text-sm text-primary">{line.price}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted">{line.detail}</p>
                </li>
              ))}
            </ul>
            <div className="p-5">
              <Link
                to="/contact"
                search={{ service: plan.id }}
                className="inline-flex h-12 w-full items-center justify-center border border-border text-sm hover:border-primary"
              >
                {t.pricingPage.cta}
              </Link>
            </div>
          </section>
        ))}
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-16 text-sm leading-relaxed text-muted">{t.pricingPage.foot}</p>
    </>
  );
}
