import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { PageIntro } from "@/components/shell";
import { EMAIL, type ServiceId } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { loadTickets, makeTicketId, removeTicket, saveTicket, type Ticket } from "@/lib/tickets";

type ContactSearch = {
  service?: string;
  ticket?: string;
  topic?: string;
};

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearch => {
    const result: ContactSearch = {};
    if (typeof search.service === "string" && search.service) result.service = search.service;
    if (typeof search.ticket === "string" && search.ticket) result.ticket = search.ticket;
    if (typeof search.topic === "string" && search.topic) result.topic = search.topic;
    return result;
  },
  component: ContactPage,
});

const SERVICES: ServiceId[] = ["code", "reseau", "depan", "mix"];

function ContactPage() {
  const search = Route.useSearch();
  const { t } = useI18n();
  const topic = t.topics.find((item) => item.id === search.topic);
  const initialService = SERVICES.includes(search.service as ServiceId)
    ? (search.service as ServiceId)
    : "mix";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<ServiceId>(initialService);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [done, setDone] = useState<Ticket | null>(null);
  const [copied, setCopied] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    setTickets(loadTickets());
  }, []);

  function buildBody(record: Ticket) {
    const serviceLabel = t.contact.services.find((item) => item.id === record.service)?.label ?? record.service;
    const topicLine = topic ? `${topic.title}\n` : "";
    return `${t.contact.ref}: ${record.id}\n${t.contact.service}: ${serviceLabel}\n${topicLine}${t.contact.name}: ${record.name}\n${t.contact.email}: ${record.email}\n${t.contact.phone}: ${record.phone || "—"}\n\n${record.message}`;
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (name.trim().length < 2) nextErrors.name = t.contact.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = t.contact.errEmail;
    if (message.trim().length < 8) nextErrors.message = t.contact.errMessage;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const record: Ticket = {
      id: search.ticket || makeTicketId(),
      service,
      topic: topic?.title ?? "",
      when: "",
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
      created: new Date().toISOString(),
    };
    setTickets(saveTicket(record));
    setDone(record);
    setCopied(false);
  }

  const mailto = done
    ? `mailto:${EMAIL}?subject=${encodeURIComponent(`Adev ${done.id} — ${done.name}`)}&body=${encodeURIComponent(buildBody(done))}`
    : "";

  return (
    <>
      <PageIntro kicker={t.contact.kicker} title={t.contact.title} lede={t.contact.lede} />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {search.ticket || topic ? (
            <p className="mb-6 border border-border bg-surface px-4 py-3 font-mono text-xs text-primary">
              {search.ticket ? `${search.ticket} · ` : ""}
              {topic?.title}
            </p>
          ) : null}

          {done ? (
            <div className="step-in frame border border-border bg-surface p-6">
              <p className="font-mono text-xs text-primary">{done.id}</p>
              <h2 className="mt-3 text-2xl font-medium">{t.contact.successTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t.contact.successBody}</p>
              <pre className="mt-5 overflow-x-auto border border-border bg-bg p-4 font-mono text-xs leading-relaxed text-muted">
                {buildBody(done)}
              </pre>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={mailto}
                  className="inline-flex h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-fg"
                >
                  {t.contact.mail}
                </a>
                <button
                  type="button"
                  className="inline-flex h-12 items-center justify-center border border-border px-5 text-sm"
                  onClick={() => {
                    void navigator.clipboard.writeText(buildBody(done)).then(() => {
                      setCopied(true);
                    });
                  }}
                >
                  {copied ? t.contact.copied : t.contact.copy}
                </button>
                <button
                  type="button"
                  className="inline-flex h-12 items-center justify-center px-3 text-sm text-muted"
                  onClick={() => setDone(null)}
                >
                  {t.contact.another}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <Field label={t.contact.name} error={errors.name}>
                <input
                  className={inputClass}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={t.contact.namePh}
                  autoComplete="name"
                  name="name"
                />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={t.contact.email} error={errors.email}>
                  <input
                    className={inputClass}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={t.contact.emailPh}
                    autoComplete="email"
                    inputMode="email"
                    name="email"
                  />
                </Field>
                <Field label={t.contact.phone} hint={t.contact.optional}>
                  <input
                    className={inputClass}
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder={t.contact.phonePh}
                    autoComplete="tel"
                    name="tel"
                  />
                </Field>
              </div>
              <Field label={t.contact.service}>
                <select
                  className={inputClass}
                  value={service}
                  name="service"
                  onChange={(event) => setService(event.target.value as ServiceId)}
                >
                  {t.contact.services.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={t.contact.message} error={errors.message}>
                <textarea
                  className={`${inputClass} min-h-36 py-3`}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={t.contact.messagePh}
                  name="message"
                />
              </Field>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-fg"
              >
                {t.contact.send}
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5">
          <div className="border border-border bg-surface p-5">
            <p className="font-mono text-xs text-primary">{t.contact.asideTitle}</p>
            <p className="mt-4 font-mono text-xs text-muted">{t.contact.emailLabel}</p>
            <a className="mt-1 block text-sm hover:text-primary" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <p className="mt-4 font-mono text-xs text-muted">{t.contact.placeLabel}</p>
            <p className="mt-1 text-sm">{t.contact.place}</p>
            <p className="mt-4 text-sm text-muted">{t.contact.reply}</p>
          </div>

          <div className="mt-6">
            <h2 className="font-mono text-xs text-primary">{t.contact.ticketsTitle}</h2>
            {tickets.length === 0 ? (
              <p className="mt-3 text-sm text-muted">{t.contact.ticketsEmpty}</p>
            ) : (
              <ul className="mt-3 border-t border-border">
                {tickets.map((item) => (
                  <li key={item.id} className="flex items-start justify-between gap-3 border-b border-border py-3">
                    <div>
                      <p className="font-mono text-sm text-primary">{item.id}</p>
                      <p className="mt-1 text-sm">
                        {item.name} · {item.topic || item.service}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="h-11 shrink-0 px-2 text-xs text-muted hover:text-fg"
                      onClick={() => setTickets(removeTicket(item.id))}
                    >
                      {t.contact.remove}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}

const inputClass =
  "h-12 w-full border border-border bg-surface px-3 text-sm text-fg outline-none placeholder:text-muted focus:border-primary";

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline justify-between gap-3 text-sm">
        <span>{label}</span>
        {hint ? <span className="font-mono text-xs text-muted">{hint}</span> : null}
      </span>
      {children}
      {error ? <span className="mt-2 block text-sm text-primary">{error}</span> : null}
    </label>
  );
}
