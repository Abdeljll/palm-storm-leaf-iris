import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageIntro } from "@/components/shell";
import { useI18n } from "@/lib/i18n";
import { formatCad, makeTicketId } from "@/lib/tickets";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/atelier")({
  component: AtelierPage,
});

type Step = "need" | "detail" | "when" | "result";

const serviceName = (id: string, labels: { id: string; label: string }[]) =>
  labels.find((item) => item.id === id)?.label ?? id;

function AtelierPage() {
  const { t, lang } = useI18n();
  const [step, setStep] = useState<Step>("need");
  const [need, setNeed] = useState("");
  const [topicId, setTopicId] = useState("");
  const [whenId, setWhenId] = useState("");
  const [ticket, setTicket] = useState("");

  const topic = t.topics.find((item) => item.id === topicId);
  const when = t.whens.find((item) => item.id === whenId);
  const detailChoices =
    need === "unsure"
      ? t.symptoms.map((item) => ({ id: item.topicId, title: item.title, text: "" }))
      : t.topics
          .filter((item) => item.service === need)
          .map((item) => ({ id: item.id, title: item.title, text: item.text }));

  const steps: { id: Step; label: string }[] = [
    { id: "need", label: t.atelier.need },
    { id: "detail", label: t.atelier.detail },
    { id: "when", label: t.atelier.when },
    { id: "result", label: t.atelier.result },
  ];
  const stepIndex = steps.findIndex((item) => item.id === step);

  function pickNeed(id: string) {
    setNeed(id);
    setTopicId("");
    setStep("detail");
  }

  function pickTopic(id: string) {
    setTopicId(id);
    setStep("when");
  }

  function pickWhen(id: string) {
    setWhenId(id);
    setTicket((current) => current || makeTicketId());
    setStep("result");
  }

  function restart() {
    setStep("need");
    setNeed("");
    setTopicId("");
    setWhenId("");
    setTicket("");
  }

  const range =
    topic == null
      ? ""
      : topic.high == null
        ? `${t.atelier.fromLabel} ${formatCad(topic.low, lang)}`
        : `${formatCad(topic.low, lang)} – ${formatCad(topic.high, lang)}`;

  return (
    <>
      <PageIntro kicker={t.atelier.kicker} title={t.atelier.title} lede={t.atelier.lede} />
      <div className="mx-auto max-w-6xl px-5 py-12">
        <ol className="grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
          {steps.map((item, index) => (
            <li
              key={item.id}
              className={cn("bg-bg px-4 py-3", index === stepIndex && "bg-surface")}
              aria-current={index === stepIndex ? "step" : undefined}
            >
              <p className="font-mono text-xs text-primary">0{index + 1}</p>
              <p className={cn("mt-1 text-sm", index === stepIndex ? "text-fg" : "text-muted")}>{item.label}</p>
            </li>
          ))}
        </ol>

        <div className="mt-3 h-0.5 bg-border">
          <div className="meter h-full bg-primary" style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }} />
        </div>

        <div key={step} className="step-in">
        {step === "need" ? (
          <ul className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2">
            {t.needs.map((item) => (
              <li key={item.id} className="bg-bg">
                <button
                  type="button"
                  onClick={() => pickNeed(item.id)}
                  className="choice flex h-full w-full flex-col items-start px-5 py-6 text-left"
                >
                  <span className="text-xl font-medium">{item.title}</span>
                  <span className="mt-2 text-sm text-muted">{item.text}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        {step === "detail" ? (
          <ChoiceList
            title={t.atelier.detail}
            items={detailChoices}
            onPick={pickTopic}
            onBack={() => setStep("need")}
            backLabel={t.atelier.back}
          />
        ) : null}

        {step === "when" ? (
          <ChoiceList
            title={t.atelier.when}
            items={t.whens.map((item) => ({ id: item.id, title: item.title, text: item.text }))}
            onPick={pickWhen}
            onBack={() => setStep("detail")}
            backLabel={t.atelier.back}
          />
        ) : null}

        {step === "result" && topic && when ? (
          <div className="frame mt-8 border border-border bg-surface p-6 sm:p-8">
            <p className="font-mono text-xs text-primary">{t.atelier.result}</p>
            <p className="mt-3 font-mono text-3xl text-fg">{ticket}</p>
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs text-muted">{t.atelier.serviceLabel}</dt>
                <dd className="mt-1 text-lg">{serviceName(topic.service, t.contact.services)}</dd>
                <dd className="text-sm text-muted">{topic.title}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted">{t.atelier.rangeLabel}</dt>
                <dd className="mt-1 text-lg text-primary">{range}</dd>
                <dd className="text-sm text-muted">{topic.note}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-xs text-muted">{t.atelier.whenLabel}</dt>
                <dd className="mt-1">{when.text}</dd>
              </div>
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-muted">{topic.text}</p>
            <p className="mt-2 text-xs text-muted">{t.atelier.credit}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                search={{ service: topic.service, ticket, topic: topic.id }}
                className="inline-flex h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-fg"
              >
                {t.atelier.toContact}
              </Link>
              <button
                type="button"
                onClick={restart}
                className="inline-flex h-12 items-center justify-center border border-border px-5 text-sm"
              >
                {t.atelier.restart}
              </button>
            </div>
          </div>
        ) : null}
        </div>
      </div>
    </>
  );
}

function ChoiceList({
  title,
  items,
  onPick,
  onBack,
  backLabel,
}: {
  title: string;
  items: { id: string; title: string; text: string }[];
  onPick: (id: string) => void;
  onBack: () => void;
  backLabel: string;
}) {
  return (
    <div className="mt-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-medium">{title}</h2>
        <button type="button" onClick={onBack} className="h-11 px-2 text-sm text-muted hover:text-fg">
          {backLabel}
        </button>
      </div>
      <ul className="mt-4 border-t border-border">
        {items.map((item) => (
          <li key={item.id} className="border-b border-border">
            <button
              type="button"
              onClick={() => onPick(item.id)}
              className="choice flex w-full flex-col items-start py-4 text-left hover:text-primary"
            >
              <span className="text-base font-medium">{item.title}</span>
              {item.text ? <span className="mt-1 text-sm text-muted">{item.text}</span> : null}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
