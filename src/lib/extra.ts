import type { Lang, ServiceId } from "@/lib/content";

export type Capability = {
  id: string;
  service: ServiceId;
  icon: string;
  title: string;
  text: string;
  color: "cyan" | "violet" | "pink" | "lime" | "amber";
};

const fr = {
  theme: { dark: "Passer en thème sombre", light: "Passer en thème clair" },
  hero: {
    badge: "Centre informatique · Montréal",
    lead: "On s'occupe de",
    words: ["votre code.", "votre réseau.", "vos pannes.", "votre site.", "vos données.", "votre sécurité."],
    sub: "Un seul atelier pour tout ce qui a une prise, une puce ou une ligne de code.",
  },
  stats: [
    { to: 3, suffix: "", label: "métiers sous un même toit" },
    { to: 24, suffix: " h", label: "réponse visée (jours ouvrés)" },
    { to: 0, suffix: " $", label: "pour le premier échange" },
    { to: 2, suffix: "", label: "langues : français · English" },
  ],
  capsKicker: "// tout_ce_qu_on_fait",
  capsTitle: "Le centre informatique qui fait vraiment tout.",
  capsLede: "Du câble au cloud, du clavier au code. Choisissez une case, on ouvre le ticket.",
  caps: [
    { id: "web", service: "code", icon: "globe", title: "Sites web", text: "Vitrines rapides, responsives, bien référencées.", color: "cyan" },
    { id: "app", service: "code", icon: "app", title: "Applications sur mesure", text: "Web apps, tableaux de bord, outils métier.", color: "violet" },
    { id: "auto", service: "code", icon: "bot", title: "Automatisation", text: "Scripts, intégrations, tâches répétitives supprimées.", color: "pink" },
    { id: "wifi", service: "reseau", icon: "wifi", title: "Wi-Fi & réseau", text: "Couverture, bornes, routeur, réseau invité.", color: "lime" },
    { id: "secu", service: "reseau", icon: "shield", title: "Sécurité", text: "Accès séparés, mots de passe, comptes compromis.", color: "amber" },
    { id: "backup", service: "reseau", icon: "cloud", title: "Sauvegardes & NAS", text: "Copies automatiques, restauration testée.", color: "cyan" },
    { id: "pc", service: "depan", icon: "laptop", title: "Dépannage PC & Mac", text: "Ne démarre plus, lenteur, écran noir.", color: "violet" },
    { id: "virus", service: "depan", icon: "bug", title: "Virus & nettoyage", text: "Pubs, logiciels malveillants, remise au propre.", color: "pink" },
    { id: "data", service: "depan", icon: "drive", title: "Récupération de données", text: "Disques, clés, cartes — sans promesse magique.", color: "lime" },
    { id: "build", service: "depan", icon: "cpu", title: "Montage & upgrade", text: "PC sur mesure, SSD, RAM, mise à niveau.", color: "amber" },
    { id: "remote", service: "mix", icon: "remote", title: "Assistance à distance", text: "Prise en main sécurisée, sans déplacement.", color: "cyan" },
    { id: "care", service: "mix", icon: "wrench", title: "Maintenance continue", text: "Mises à jour, suivi, un contact qui connaît votre parc.", color: "violet" },
  ] satisfies Capability[],
  stackKicker: "// stack",
  stack: [
    "React", "TypeScript", "Node.js", "Java", "PostgreSQL", "WebSocket", "Tailwind", "Google Cloud",
    "Windows", "macOS", "Linux", "Wi-Fi 6", "VLAN", "NAS", "Git", "Docker",
  ],
  diagram: {
    kicker: "// topologie",
    title: "Tout est relié. Nous aussi.",
    lede: "Un bug d'appli peut venir du Wi-Fi, une lenteur peut venir d'un disque. Comme on touche aux trois couches, on remonte la vraie cause.",
    nodes: { code: "Code", net: "Réseau", fix: "Atelier", you: "Vous" },
  },
  contact: {
    lede: "Votre message arrive directement à l'atelier. Réponse visée sous un jour ouvré.",
    send: "Envoyer le message",
    sending: "Envoi…",
    successTitle: "Message envoyé !",
    successBody: "L'atelier a bien reçu votre demande. Gardez la référence ci-dessous, on vous répond par e-mail.",
    failed: "L'envoi a échoué. Réessayez, ou utilisez le lien e-mail ci-dessous.",
    mailFallback: "Envoyer plutôt par e-mail",
    ticketsTitle: "Vos demandes envoyées depuis cet appareil",
  },
};

const en: typeof fr = {
  theme: { dark: "Switch to dark theme", light: "Switch to light theme" },
  hero: {
    badge: "Computer centre · Montréal",
    lead: "We take care of",
    words: ["your code.", "your network.", "your breakdowns.", "your website.", "your data.", "your security."],
    sub: "One workshop for everything with a plug, a chip or a line of code.",
  },
  stats: [
    { to: 3, suffix: "", label: "trades under one roof" },
    { to: 24, suffix: " h", label: "target reply (business days)" },
    { to: 0, suffix: " $", label: "for the first conversation" },
    { to: 2, suffix: "", label: "languages: français · English" },
  ],
  capsKicker: "// everything_we_do",
  capsTitle: "The computer centre that really does it all.",
  capsLede: "From cable to cloud, keyboard to code. Pick a tile and we open the ticket.",
  caps: [
    { id: "web", service: "code", icon: "globe", title: "Websites", text: "Fast, responsive showcase sites that get found.", color: "cyan" },
    { id: "app", service: "code", icon: "app", title: "Custom applications", text: "Web apps, dashboards, business tools.", color: "violet" },
    { id: "auto", service: "code", icon: "bot", title: "Automation", text: "Scripts, integrations, repetitive work removed.", color: "pink" },
    { id: "wifi", service: "reseau", icon: "wifi", title: "Wi-Fi & network", text: "Coverage, access points, router, guest network.", color: "lime" },
    { id: "secu", service: "reseau", icon: "shield", title: "Security", text: "Separated access, passwords, compromised accounts.", color: "amber" },
    { id: "backup", service: "reseau", icon: "cloud", title: "Backups & NAS", text: "Automatic copies, tested restores.", color: "cyan" },
    { id: "pc", service: "depan", icon: "laptop", title: "PC & Mac repair", text: "Won't boot, slowness, black screen.", color: "violet" },
    { id: "virus", service: "depan", icon: "bug", title: "Virus cleanup", text: "Adware, malware, back to a clean machine.", color: "pink" },
    { id: "data", service: "depan", icon: "drive", title: "Data recovery", text: "Drives, USB keys, cards — no magic promises.", color: "lime" },
    { id: "build", service: "depan", icon: "cpu", title: "Builds & upgrades", text: "Custom PCs, SSD, RAM, upgrades.", color: "amber" },
    { id: "remote", service: "mix", icon: "remote", title: "Remote support", text: "Secure remote session, no trip needed.", color: "cyan" },
    { id: "care", service: "mix", icon: "wrench", title: "Ongoing maintenance", text: "Updates, follow-up, one contact who knows your setup.", color: "violet" },
  ],
  stackKicker: "// stack",
  stack: fr.stack,
  diagram: {
    kicker: "// topology",
    title: "Everything is connected. So are we.",
    lede: "An app bug can come from the Wi-Fi, slowness can come from a disk. Because we work all three layers, we find the real cause.",
    nodes: { code: "Code", net: "Network", fix: "Workshop", you: "You" },
  },
  contact: {
    lede: "Your message goes straight to the workshop. Target reply within one business day.",
    send: "Send message",
    sending: "Sending…",
    successTitle: "Message sent!",
    successBody: "The workshop received your request. Keep the reference below — we'll reply by email.",
    failed: "Sending failed. Try again, or use the email link below.",
    mailFallback: "Send by email instead",
    ticketsTitle: "Requests sent from this device",
  },
};

export const extra: Record<Lang, typeof fr> = { fr, en };
