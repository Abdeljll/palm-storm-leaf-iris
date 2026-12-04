//#region node_modules/.nitro/vite/services/ssr/assets/tickets-DqoOYxs1.js
var KEY = "adev-tickets";
function makeTicketId() {
	return `ADEV-${Math.floor(Math.random() * 65535).toString(16).toUpperCase().padStart(4, "0")}`;
}
function loadTickets() {
	if (typeof localStorage === "undefined") return [];
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter(isTicket).slice(0, 8);
	} catch {
		return [];
	}
}
function saveTicket(ticket) {
	const next = [ticket, ...loadTickets().filter((item) => item.id !== ticket.id)].slice(0, 8);
	localStorage.setItem(KEY, JSON.stringify(next));
	return next;
}
function removeTicket(id) {
	const next = loadTickets().filter((item) => item.id !== id);
	localStorage.setItem(KEY, JSON.stringify(next));
	return next;
}
function formatCad(amount, lang) {
	return new Intl.NumberFormat(lang === "fr" ? "fr-CA" : "en-CA", {
		style: "currency",
		currency: "CAD",
		maximumFractionDigits: 0
	}).format(amount);
}
function isTicket(value) {
	if (!value || typeof value !== "object") return false;
	const row = value;
	return typeof row.id === "string" && typeof row.message === "string";
}
//#endregion
export { saveTicket as a, removeTicket as i, loadTickets as n, makeTicketId as r, formatCad as t };
