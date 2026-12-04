import { b as Link, q as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as useI18n } from "./i18n-D1otx5y-.mjs";
import { r as PageIntro } from "./router-BDPIfwWf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tarifs-DdX0Yf4r.js
var import_jsx_runtime = require_jsx_runtime();
function PricingPage() {
	const { t } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: t.pricingPage.kicker,
			title: t.pricingPage.title,
			lede: t.pricingPage.lede
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto grid max-w-6xl gap-8 px-5 py-14 lg:grid-cols-3",
			children: t.plans.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "border border-border bg-surface",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "border-b border-border px-5 py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-medium",
							children: plan.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: plan.lede
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: plan.lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-b border-border px-5 py-4 last:border-b-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: line.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "shrink-0 font-mono text-sm text-primary",
								children: line.price
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: line.detail
						})]
					}, line.name)) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							search: { service: plan.id },
							className: "inline-flex h-12 w-full items-center justify-center border border-border text-sm hover:border-primary",
							children: t.pricingPage.cta
						})
					})
				]
			}, plan.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mx-auto max-w-6xl px-5 pb-16 text-sm leading-relaxed text-muted",
			children: t.pricingPage.foot
		})
	] });
}
//#endregion
export { PricingPage as component };
