import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageIntro } from "@/components/shell";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

function ServicesPage() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageIntro kicker={t.servicesPage.kicker} title={t.servicesPage.title} lede={t.servicesPage.lede} />
      {t.blocks.map((block) => (
        <section id={block.id} key={block.id} className="view-in scroll-mt-24 border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-primary">{block.index}</p>
              <h2 className="mt-3 text-3xl font-medium tracking-tight">{block.name}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{block.promise}</p>
              <Link
                to="/atelier"
                className="mt-6 inline-flex h-12 items-center bg-primary px-5 text-sm font-medium text-primary-fg"
              >
                {block.cta}
              </Link>
            </div>
            <div className="lg:col-span-7">
              <p className="leading-relaxed text-muted">{block.text}</p>
              <ul className="mt-6 border-t border-border">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-border py-3 text-sm">
                    <span className="font-mono text-xs text-primary">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-medium tracking-tight">{t.faq.title}</h2>
        <div className="mt-8 border-t border-border">
          {t.faq.items.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.q} className="border-b border-border">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="text-base font-medium">{item.q}</span>
                  <span className={cn("acc-mark font-mono text-sm text-primary", isOpen && "open")} aria-hidden="true">
                    +
                  </span>
                </button>
                <div className={cn("acc", isOpen && "open")}>
                  <div>
                    <p className="max-w-3xl pb-4 text-sm leading-relaxed text-muted">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
