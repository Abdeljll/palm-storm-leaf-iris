import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, b as Link, q as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as useI18n } from "./i18n-D1otx5y-.mjs";
import { i as cn, r as PageIntro } from "./router-BDPIfwWf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/services-CaP2sUML.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ServicesPage() {
	const { t } = useI18n();
	const [open, setOpen] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: t.servicesPage.kicker,
			title: t.servicesPage.title,
			lede: t.servicesPage.lede
		}),
		t.blocks.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: block.id,
			className: "scroll-mt-24 border-b border-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-8 px-5 py-14 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs text-primary",
							children: block.index
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 text-3xl font-medium tracking-tight",
							children: block.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-lg leading-relaxed text-muted",
							children: block.promise
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/atelier",
							className: "mt-6 inline-flex h-12 items-center bg-primary px-5 text-sm font-medium text-primary-fg",
							children: block.cta
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "leading-relaxed text-muted",
						children: block.text
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 border-t border-border",
						children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-4 border-b border-border py-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs text-primary",
								children: "+"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
						}, item))
					})]
				})]
			})
		}, block.id)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-3xl font-medium tracking-tight",
				children: t.faq.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 border-t border-border",
				children: t.faq.items.map((item, index) => {
					const isOpen = open === index;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b border-border",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex w-full items-center justify-between gap-4 py-4 text-left",
							"aria-expanded": isOpen,
							onClick: () => setOpen(isOpen ? null : index),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-base font-medium",
								children: item.q
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-sm text-primary",
								"aria-hidden": "true",
								children: isOpen ? "–" : "+"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("max-w-3xl pb-4 text-sm leading-relaxed text-muted", !isOpen && "hidden"),
							children: item.a
						})]
					}, item.q);
				})
			})]
		})
	] });
}
//#endregion
export { ServicesPage as component };
