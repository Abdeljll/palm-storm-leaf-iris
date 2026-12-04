import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, b as Link, q as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as useI18n } from "./i18n-D1otx5y-.mjs";
import { i as cn, r as PageIntro } from "./router-BDPIfwWf.mjs";
import { r as makeTicketId, t as formatCad } from "./tickets-DqoOYxs1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/atelier-C8qWOG4y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var serviceName = (id, labels) => labels.find((item) => item.id === id)?.label ?? id;
function AtelierPage() {
	const { t, lang } = useI18n();
	const [step, setStep] = (0, import_react.useState)("need");
	const [need, setNeed] = (0, import_react.useState)("");
	const [topicId, setTopicId] = (0, import_react.useState)("");
	const [whenId, setWhenId] = (0, import_react.useState)("");
	const [ticket, setTicket] = (0, import_react.useState)("");
	const topic = t.topics.find((item) => item.id === topicId);
	const when = t.whens.find((item) => item.id === whenId);
	const detailChoices = need === "unsure" ? t.symptoms.map((item) => ({
		id: item.topicId,
		title: item.title,
		text: ""
	})) : t.topics.filter((item) => item.service === need).map((item) => ({
		id: item.id,
		title: item.title,
		text: item.text
	}));
	const steps = [
		{
			id: "need",
			label: t.atelier.need
		},
		{
			id: "detail",
			label: t.atelier.detail
		},
		{
			id: "when",
			label: t.atelier.when
		},
		{
			id: "result",
			label: t.atelier.result
		}
	];
	const stepIndex = steps.findIndex((item) => item.id === step);
	function pickNeed(id) {
		setNeed(id);
		setTopicId("");
		setStep("detail");
	}
	function pickTopic(id) {
		setTopicId(id);
		setStep("when");
	}
	function pickWhen(id) {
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
	const range = topic == null ? "" : topic.high == null ? `${t.atelier.fromLabel} ${formatCad(topic.low, lang)}` : `${formatCad(topic.low, lang)} – ${formatCad(topic.high, lang)}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		kicker: t.atelier.kicker,
		title: t.atelier.title,
		lede: t.atelier.lede
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-5 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4",
				children: steps.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: cn("bg-bg px-4 py-3", index === stepIndex && "bg-surface"),
					"aria-current": index === stepIndex ? "step" : void 0,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-xs text-primary",
						children: ["0", index + 1]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: cn("mt-1 text-sm", index === stepIndex ? "text-fg" : "text-muted"),
						children: item.label
					})]
				}, item.id))
			}),
			step === "need" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 grid gap-px border border-border bg-border sm:grid-cols-2",
				children: t.needs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "bg-bg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => pickNeed(item.id),
						className: "flex h-full w-full flex-col items-start px-5 py-6 text-left hover:bg-surface",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xl font-medium",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-2 text-sm text-muted",
							children: item.text
						})]
					})
				}, item.id))
			}) : null,
			step === "detail" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceList, {
				title: t.atelier.detail,
				items: detailChoices,
				onPick: pickTopic,
				onBack: () => setStep("need"),
				backLabel: t.atelier.back
			}) : null,
			step === "when" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceList, {
				title: t.atelier.when,
				items: t.whens.map((item) => ({
					id: item.id,
					title: item.title,
					text: item.text
				})),
				onPick: pickWhen,
				onBack: () => setStep("detail"),
				backLabel: t.atelier.back
			}) : null,
			step === "result" && topic && when ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "frame mt-8 border border-border bg-surface p-6 sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-primary",
						children: t.atelier.result
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-mono text-3xl text-fg",
						children: ticket
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-8 grid gap-6 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-mono text-xs text-muted",
									children: t.atelier.serviceLabel
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-lg",
									children: serviceName(topic.service, t.contact.services)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "text-sm text-muted",
									children: topic.title
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-mono text-xs text-muted",
									children: t.atelier.rangeLabel
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-lg text-primary",
									children: range
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "text-sm text-muted",
									children: topic.note
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-mono text-xs text-muted",
									children: t.atelier.whenLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1",
									children: when.text
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-sm leading-relaxed text-muted",
						children: topic.text
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted",
						children: t.atelier.credit
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							search: {
								service: topic.service,
								ticket,
								topic: topic.id
							},
							className: "inline-flex h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-fg",
							children: t.atelier.toContact
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: restart,
							className: "inline-flex h-12 items-center justify-center border border-border px-5 text-sm",
							children: t.atelier.restart
						})]
					})
				]
			}) : null
		]
	})] });
}
function ChoiceList({ title, items, onPick, onBack, backLabel }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-medium",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onBack,
				className: "h-11 px-2 text-sm text-muted hover:text-fg",
				children: backLabel
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 border-t border-border",
			children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "border-b border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onPick(item.id),
					className: "flex w-full flex-col items-start py-4 text-left hover:text-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-base font-medium",
						children: item.title
					}), item.text ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 text-sm text-muted",
						children: item.text
					}) : null]
				})
			}, item.id))
		})]
	});
}
//#endregion
export { AtelierPage as component };
