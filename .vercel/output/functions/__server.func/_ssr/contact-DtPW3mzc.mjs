import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, q as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as useI18n, t as EMAIL } from "./i18n-D1otx5y-.mjs";
import { n as Route$3, r as PageIntro } from "./router-BDPIfwWf.mjs";
import { a as saveTicket, i as removeTicket, n as loadTickets, r as makeTicketId } from "./tickets-DqoOYxs1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-DtPW3mzc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SERVICES = [
	"code",
	"reseau",
	"depan",
	"mix"
];
function ContactPage() {
	const search = Route$3.useSearch();
	const { t } = useI18n();
	const topic = t.topics.find((item) => item.id === search.topic);
	const initialService = SERVICES.includes(search.service) ? search.service : "mix";
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [service, setService] = (0, import_react.useState)(initialService);
	const [message, setMessage] = (0, import_react.useState)("");
	const [errors, setErrors] = (0, import_react.useState)({});
	const [done, setDone] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [tickets, setTickets] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		setTickets(loadTickets());
	}, []);
	function buildBody(record) {
		const serviceLabel = t.contact.services.find((item) => item.id === record.service)?.label ?? record.service;
		const topicLine = topic ? `${topic.title}\n` : "";
		return `${t.contact.ref}: ${record.id}\n${t.contact.service}: ${serviceLabel}\n${topicLine}${t.contact.name}: ${record.name}\n${t.contact.email}: ${record.email}\n${t.contact.phone}: ${record.phone || "—"}\n\n${record.message}`;
	}
	function onSubmit(event) {
		event.preventDefault();
		const nextErrors = {};
		if (name.trim().length < 2) nextErrors.name = t.contact.errName;
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = t.contact.errEmail;
		if (message.trim().length < 8) nextErrors.message = t.contact.errMessage;
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;
		const record = {
			id: search.ticket || makeTicketId(),
			service,
			topic: topic?.title ?? "",
			when: "",
			name: name.trim(),
			email: email.trim(),
			phone: phone.trim(),
			message: message.trim(),
			created: (/* @__PURE__ */ new Date()).toISOString()
		};
		setTickets(saveTicket(record));
		setDone(record);
		setCopied(false);
	}
	const mailto = done ? `mailto:${EMAIL}?subject=${encodeURIComponent(`Adev ${done.id} — ${done.name}`)}&body=${encodeURIComponent(buildBody(done))}` : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		kicker: t.contact.kicker,
		title: t.contact.title,
		lede: t.contact.lede
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:col-span-7",
			children: [search.ticket || topic ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-6 border border-border bg-surface px-4 py-3 font-mono text-xs text-primary",
				children: [search.ticket ? `${search.ticket} · ` : "", topic?.title]
			}) : null, done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "frame border border-border bg-surface p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-primary",
						children: done.id
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 text-2xl font-medium",
						children: t.contact.successTitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted",
						children: t.contact.successBody
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "mt-5 overflow-x-auto border border-border bg-bg p-4 font-mono text-xs leading-relaxed text-muted",
						children: buildBody(done)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-col gap-3 sm:flex-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: mailto,
								className: "inline-flex h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-fg",
								children: t.contact.mail
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex h-12 items-center justify-center border border-border px-5 text-sm",
								onClick: () => {
									navigator.clipboard.writeText(buildBody(done)).then(() => {
										setCopied(true);
									});
								},
								children: copied ? t.contact.copied : t.contact.copy
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex h-12 items-center justify-center px-3 text-sm text-muted",
								onClick: () => setDone(null),
								children: t.contact.another
							})
						]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit,
				noValidate: true,
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: t.contact.name,
						error: errors.name,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: inputClass,
							value: name,
							onChange: (event) => setName(event.target.value),
							placeholder: t.contact.namePh,
							autoComplete: "name",
							name: "name"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-5 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: t.contact.email,
							error: errors.email,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: email,
								onChange: (event) => setEmail(event.target.value),
								placeholder: t.contact.emailPh,
								autoComplete: "email",
								inputMode: "email",
								name: "email"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: t.contact.phone,
							hint: t.contact.optional,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: inputClass,
								value: phone,
								onChange: (event) => setPhone(event.target.value),
								placeholder: t.contact.phonePh,
								autoComplete: "tel",
								name: "tel"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: t.contact.service,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: inputClass,
							value: service,
							name: "service",
							onChange: (event) => setService(event.target.value),
							children: t.contact.services.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.id,
								children: item.label
							}, item.id))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: t.contact.message,
						error: errors.message,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${inputClass} min-h-36 py-3`,
							value: message,
							onChange: (event) => setMessage(event.target.value),
							placeholder: t.contact.messagePh,
							name: "message"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "inline-flex h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-fg",
						children: t.contact.send
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "lg:col-span-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border border-border bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-primary",
						children: t.contact.asideTitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 font-mono text-xs text-muted",
						children: t.contact.emailLabel
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "mt-1 block text-sm hover:text-primary",
						href: `mailto:${EMAIL}`,
						children: EMAIL
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 font-mono text-xs text-muted",
						children: t.contact.placeLabel
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm",
						children: t.contact.place
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted",
						children: t.contact.reply
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-mono text-xs text-primary",
					children: t.contact.ticketsTitle
				}), tickets.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: t.contact.ticketsEmpty
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 border-t border-border",
					children: tickets.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start justify-between gap-3 border-b border-border py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-sm text-primary",
							children: item.id
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm",
							children: [
								item.name,
								" · ",
								item.topic || item.service
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 shrink-0 px-2 text-xs text-muted hover:text-fg",
							onClick: () => setTickets(removeTicket(item.id)),
							children: t.contact.remove
						})]
					}, item.id))
				})]
			})]
		})]
	})] });
}
var inputClass = "h-12 w-full border border-border bg-surface px-3 text-sm text-fg outline-none placeholder:text-muted focus:border-primary";
function Field({ label, hint, error, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "mb-2 flex items-baseline justify-between gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs text-muted",
					children: hint
				}) : null]
			}),
			children,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-2 block text-sm text-primary",
				children: error
			}) : null
		]
	});
}
//#endregion
export { ContactPage as component };
