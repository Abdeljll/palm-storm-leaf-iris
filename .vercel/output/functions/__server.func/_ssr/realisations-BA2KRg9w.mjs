import { q as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as useI18n } from "./i18n-D1otx5y-.mjs";
import { i as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { r as PageIntro } from "./router-BDPIfwWf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/realisations-BA2KRg9w.js
var import_jsx_runtime = require_jsx_runtime();
function WorkPage() {
	const { t } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		kicker: t.workPage.kicker,
		title: t.workPage.title,
		lede: t.workPage.lede
	}), t.cases.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "border-b border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-8 px-5 py-14 lg:grid-cols-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-primary",
						children: item.index
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 text-3xl font-medium tracking-tight",
						children: item.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-5 flex flex-wrap gap-2",
						children: item.stack.map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "border border-border px-2 py-1 font-mono text-xs text-muted",
							children: chip
						}, chip))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg leading-relaxed text-muted",
						children: item.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 space-y-3",
						children: item.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-2 size-1 shrink-0 bg-primary",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: point })]
						}, point))
					}),
					item.links.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-wrap gap-4",
						children: item.links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: link.href,
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex items-center gap-1 text-sm text-primary hover:text-fg",
							children: [link.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })]
						}, link.href))
					}) : null
				]
			})]
		})
	}, item.index))] });
}
//#endregion
export { WorkPage as component };
