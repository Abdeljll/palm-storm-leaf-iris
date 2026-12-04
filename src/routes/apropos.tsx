import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/shell";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/apropos")({
  component: AboutPage,
});

function AboutPage() {
  const { t } = useI18n();

  return (
    <>
      <PageIntro kicker={t.about.kicker} title={t.about.title} lede={t.about.role} />
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
            <ul className="flex flex-wrap gap-4 pt-2">
              {t.profileLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary hover:text-fg"
                  >
                    {link.label}
                    <ArrowUpRight className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ol className="border-t border-border lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8">
            <li className="pb-4 font-mono text-xs text-primary">{t.about.timelineTitle}</li>
            {t.timeline.map((item) => (
              <li key={item.when} className="view-in border-t border-border py-4">
                <p className="font-mono text-xs text-muted">{item.when}</p>
                <h2 className="mt-1 text-lg font-medium">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-2xl font-medium tracking-tight">{t.about.skillsTitle}</h2>
        <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2">
          {t.skills.map((group) => (
            <div key={group.group} className="bg-bg p-5">
              <h3 className="font-mono text-xs text-primary">{group.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="border border-border px-2 py-1 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
