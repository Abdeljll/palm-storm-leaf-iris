import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, q as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/i18n-D1otx5y-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var dict = {
	fr: {
		titles: {
			home: "Adev — Centre informatique à Montréal",
			services: "Services — Adev",
			atelier: "Atelier — ouvrir un ticket — Adev",
			work: "Réalisations — Adev",
			pricing: "Tarifs — Adev",
			about: "À propos — Adev",
			contact: "Contact — Adev"
		},
		skip: "Aller au contenu",
		nav: {
			services: "Services",
			atelier: "Atelier",
			work: "Réalisations",
			pricing: "Tarifs",
			about: "À propos",
			contact: "Contact",
			ticket: "Ouvrir un ticket",
			openMenu: "Ouvrir le menu",
			closeMenu: "Fermer le menu"
		},
		footer: {
			blurb: "Centre informatique à Montréal. On remet les machines en état, on pose les réseaux, on écrit le logiciel qui manque.",
			nav: "Plan",
			visit: "Liens",
			direct: "Direct",
			rights: "Adev · Montréal · sur rendez-vous",
			index: "CODE · RÉSEAU · DÉPANNAGE"
		},
		hero: {
			kicker: "ADEV · CENTRE INFORMATIQUE · MONTRÉAL",
			titleLead: "La machine, le réseau,",
			titleEm: "et le code.",
			lede: "Adev est l'atelier d'Abdelaziz Jalal. Trois métiers, un seul banc : dépanner un poste, stabiliser un réseau, ou bâtir l'application qu'il vous faut.",
			primary: "Ouvrir un ticket",
			secondary: "Voir les services",
			terminal: `> adev status
  zone       montreal
  bench      sur rendez-vous
  metiers    code · reseau · depan
  contact    abdelazizjalal7@icloud.com`
		},
		facts: [
			{
				k: "Zone",
				v: "Montréal"
			},
			{
				k: "Modes",
				v: "Atelier · distance · sur site"
			},
			{
				k: "Devis",
				v: "Avant d'agir"
			},
			{
				k: "Langues",
				v: "Français · English"
			}
		],
		rack: {
			title: "RACK-01 · ADEV LAB",
			live: "SUR RDV",
			rows: [
				{
					id: "code",
					hash: "code",
					index: "01",
					name: "CODE",
					line: "Sites, applis, outils"
				},
				{
					id: "reseau",
					hash: "reseau",
					index: "02",
					name: "RÉSEAU",
					line: "Wi-Fi, câblage, accès"
				},
				{
					id: "depan",
					hash: "depan",
					index: "03",
					name: "DÉPANNAGE",
					line: "Postes, lenteur, données"
				}
			]
		},
		homeServices: {
			kicker: "SYS.01 / MÉTIERS",
			title: "Ce qui entre sur le banc."
		},
		method: {
			kicker: "SYS.02 / MÉTHODE",
			title: "On isole avant de remplacer.",
			lede: "Pas de pièce changée au hasard, pas de devis flou. Le déroulé est le même pour un portable muet et pour une application.",
			steps: [
				{
					n: "01",
					title: "Ticket",
					text: "Vous décrivez ce qui bloque, ou ce que vous voulez construire."
				},
				{
					n: "02",
					title: "Diagnostic",
					text: "On sépare le symptôme de la cause. À distance ou devant la machine."
				},
				{
					n: "03",
					title: "Devis",
					text: "Une fourchette écrite avant l'intervention. Vous décidez."
				},
				{
					n: "04",
					title: "Travail",
					text: "Réparation, pose réseau, ou développement. Un fil, pas trois prestataires."
				},
				{
					n: "05",
					title: "Compte-rendu",
					text: "Ce qui a été fait, ce qui reste, et comment éviter le retour."
				}
			]
		},
		founder: {
			kicker: "SYS.03 / FONDATEUR",
			role: "Analyste & développeur full stack",
			title: "Abdelaziz Jalal",
			lede: "Diplômé en informatique et génie logiciel. Analyste et développeur à la PCU du SPVM. Adev est son centre informatique à Montréal : la même rigueur, pour les postes, les réseaux et les logiciels des gens qui n'ont pas un service interne.",
			cta: "Le parcours"
		},
		teaser: {
			kicker: "SYS.04 / ORDRES DE GRANDEUR",
			title: "Des fourchettes, pas des surprises.",
			note: "Indicatif, avant taxes. Le devis écrit fait foi.",
			cta: "Tous les tarifs",
			items: [
				{
					id: "depan",
					name: "Dépannage",
					price: "dès 89 $",
					detail: "Diagnostic et remise en état d'un poste."
				},
				{
					id: "reseau",
					name: "Réseau",
					price: "dès 129 $",
					detail: "Wi-Fi, installation, sauvegardes."
				},
				{
					id: "code",
					name: "Code",
					price: "dès 1 490 $",
					detail: "Site vitrine. Les applis partent plus haut."
				}
			]
		},
		band: {
			title: "Décrivez la panne. Ou le projet.",
			lede: "L'atelier sort un ticket et une fourchette. Le premier échange ne coûte rien.",
			primary: "Passer à l'atelier",
			secondary: "Écrire directement"
		},
		servicesPage: {
			kicker: "SERVICES",
			title: "Trois métiers. Un interlocuteur.",
			lede: "Logiciel, réseau, dépannage. On peut n'en prendre qu'un. Souvent, le vrai problème est à cheval sur deux."
		},
		blocks: [
			{
				id: "code",
				index: "01",
				name: "Code",
				promise: "Sites, applications, et les petits outils qui font gagner des heures.",
				text: "Interfaces nettes, données tenues, mise en ligne sans théâtre. React, TypeScript, Node.js, Java — selon ce que le problème demande, pas selon la mode.",
				items: [
					"Site vitrine rapide, lisible sur téléphone",
					"Application web sur mesure",
					"Reprise d'un projet qui cale, bugs compris",
					"Automatisation et petits outils internes",
					"Mise en ligne et garde après livraison"
				],
				cta: "Ticket code"
			},
			{
				id: "reseau",
				index: "02",
				name: "Réseau",
				promise: "Un Wi-Fi qui tient, des accès séparés, des copies qui se restaurent.",
				text: "Maison, bureau, petit commerce. On relève d'abord la couverture et les goulots, ensuite seulement on pose du matériel.",
				items: [
					"Audit Wi-Fi et placement des bornes",
					"Routeur, switch, réseau invité",
					"Segmentation simple des accès",
					"NAS, sauvegardes, essai de restauration",
					"Nommer les machines pour s'y retrouver"
				],
				cta: "Ticket réseau"
			},
			{
				id: "depan",
				index: "03",
				name: "Dépannage",
				promise: "Le poste qui ne démarre plus, rame, ou affiche n'importe quoi.",
				text: "Windows et Mac. On dit ce qui est réparable, ce qui ne l'est pas, et ce que coûterait un remplacement avant de commander une pièce.",
				items: [
					"Ne démarre plus, écran noir, boucle",
					"Lenteur, surchauffe, bruit",
					"Virus, pubs, compte compromis",
					"Récupération de fichiers, sans promesse magique",
					"Montage et mise à niveau, pièces en sus"
				],
				cta: "Ticket dépannage"
			}
		],
		faq: {
			title: "Questions franches",
			items: [
				{
					q: "Vous vous déplacez ?",
					a: "Oui, à Montréal et autour, sur rendez-vous. Beaucoup de correctifs logiciels et de diagnostics se font à distance, sans déplacement."
				},
				{
					q: "Le diagnostic est-il payant ?",
					a: "Le premier échange pour comprendre le besoin est gratuit. Si une intervention est nécessaire, elle est chiffrée avant. Le diagnostic payant est crédité quand on enchaîne le travail."
				},
				{
					q: "Quels délais ?",
					a: "Un dépannage vise souvent 24 à 72 h selon la pièce et l'agenda. Un site ou une application commence par un cadrage, puis un planning écrit."
				},
				{
					q: "Et les données ?",
					a: "Rien n'est copié sans vous le dire. Les accès temporaires sont fermés à la fin. Les tickets remplis sur ce site restent dans votre navigateur tant que vous ne les envoyez pas."
				},
				{
					q: "Windows, Mac, les deux ?",
					a: "Les deux, et le réseau qui les relie. Une panne carte mère ou une pièce rare peut passer par un partenaire : on le dit avant de promettre une date."
				}
			]
		},
		atelier: {
			kicker: "ATELIER",
			title: "Ouvrir un ticket.",
			lede: "Quatre questions. Vous repartez avec une référence et une fourchette. Ce n'est pas encore le devis : c'est le bon métier, et l'ordre de grandeur.",
			need: "Que faut-il regarder ?",
			detail: "Précisez.",
			when: "Pour quand ?",
			result: "Ticket",
			back: "Retour",
			restart: "Recommencer",
			toContact: "Continuer vers le contact",
			serviceLabel: "Métier",
			rangeLabel: "Fourchette indicative",
			fromLabel: "à partir de",
			whenLabel: "Délai",
			credit: "Avant taxes, à Montréal. Ajusté après diagnostic."
		},
		needs: [
			{
				id: "code",
				title: "Code",
				text: "Un site, une appli, un outil, un bug."
			},
			{
				id: "reseau",
				title: "Réseau",
				text: "Wi-Fi, installation, accès, sauvegardes."
			},
			{
				id: "depan",
				title: "Dépannage",
				text: "Un ordinateur qui refuse de coopérer."
			},
			{
				id: "unsure",
				title: "Pas sûr",
				text: "Le symptôme est clair, la cause non."
			}
		],
		whens: [
			{
				id: "now",
				title: "Dès que possible",
				text: "On vise une première réponse dans la journée si le banc est libre."
			},
			{
				id: "week",
				title: "Cette semaine",
				text: "Un créneau proposé sous quelques jours."
			},
			{
				id: "plan",
				title: "Projet planifié",
				text: "On cale un cadrage avant de chiffrer au détail."
			}
		],
		topics: [
			{
				id: "boot",
				service: "depan",
				title: "Ne démarre plus",
				text: "Écran noir, boucle, aucun signe de vie. On teste alimentation, disque et démarrage avant de parler pièces.",
				low: 89,
				high: 189,
				note: "Pièces en sus si le matériel est mort."
			},
			{
				id: "slow",
				service: "depan",
				title: "Lent, chaud, bruyant",
				text: "Poussière, disque, mémoire, ou une douzaine de logiciels au démarrage. On mesure avant de formater.",
				low: 89,
				high: 220,
				note: "Un disque neuf se chiffre à part."
			},
			{
				id: "virus",
				service: "depan",
				title: "Virus, pubs, piratage",
				text: "Nettoyage, comptes, et ce qu'il faut changer pour que ça ne revienne pas la semaine suivante.",
				low: 99,
				high: 249,
				note: "Les ransomwares graves sont dits tels quels."
			},
			{
				id: "data",
				service: "depan",
				title: "Fichiers perdus",
				text: "Récupération selon le support. On ne promet pas un miracle : on dit ce qui est encore lisible.",
				low: 149,
				high: 450,
				note: "Un disque cliqué peut exiger un labo spécialisé."
			},
			{
				id: "build",
				service: "depan",
				title: "Montage ou upgrade",
				text: "Une machine tenue, dimensionnée pour l'usage réel. Main d'œuvre ici, pièces à part.",
				low: 120,
				high: null,
				note: "Le matériel est choisi avec vous, pas imposé."
			},
			{
				id: "wifi",
				service: "reseau",
				title: "Wi-Fi instable",
				text: "Relevé de couverture, placement, et maillage seulement si une seule borne ne suffit pas.",
				low: 129,
				high: 390,
				note: "Bornes facturées à part si on les fournit."
			},
			{
				id: "install",
				service: "reseau",
				title: "Nouvelle installation",
				text: "Routeur, switch, noms clairs, réseau invité. Un plan simple que quelqu'un d'autre pourra reprendre.",
				low: 199,
				high: null,
				note: "Le câblage long se devis séparément."
			},
			{
				id: "secu",
				service: "reseau",
				title: "Accès et sécurité",
				text: "Séparer invités, travail et objets connectés. Couper les accès oubliés.",
				low: 180,
				high: null,
				note: "Pas un audit de conformité réglementaire."
			},
			{
				id: "nas",
				service: "reseau",
				title: "NAS et sauvegardes",
				text: "Des copies, des droits, et un essai de restauration. Une sauvegarde non testée n'en est pas une.",
				low: 249,
				high: null,
				note: "Disques en sus."
			},
			{
				id: "site",
				service: "code",
				title: "Site vitrine",
				text: "Pages claires, formulaire, mobile. Assez pour être trouvé et contacté, sans usine à gaz.",
				low: 1490,
				high: null,
				note: "Textes et photos fournis, ou cadrés ensemble."
			},
			{
				id: "app",
				service: "code",
				title: "Application sur mesure",
				text: "Un parcours, des données, une mise en ligne. On découpe en étapes que vous pouvez arrêter.",
				low: 4900,
				high: null,
				note: "Le cadrage fixe le reste du chiffre."
			},
			{
				id: "fix",
				service: "code",
				title: "Bug ou refonte",
				text: "Audit court d'un existant, puis correctifs. On ne réécrit pas tout par réflexe.",
				low: 490,
				high: null,
				note: "L'audit est crédité si on continue."
			},
			{
				id: "auto",
				service: "code",
				title: "Automatisation",
				text: "Le fichier recopié à la main, le mail envoyé dix fois, le tableau qui ment. Un outil petit et tenable.",
				low: 890,
				high: null,
				note: "Branché sur ce que vous avez déjà."
			},
			{
				id: "audit",
				service: "mix",
				title: "Bilan complet",
				text: "Quand tout semble lié. Un diagnostic court pour dire ce qui bloque vraiment, et par quel métier commencer.",
				low: 49,
				high: 129,
				note: "Crédité si une intervention suit."
			}
		],
		symptoms: [
			{
				id: "black",
				title: "Écran noir ou ne démarre plus",
				topicId: "boot"
			},
			{
				id: "crawl",
				title: "Tout rame",
				topicId: "slow"
			},
			{
				id: "ads",
				title: "Pubs, virus, compte bizarre",
				topicId: "virus"
			},
			{
				id: "drop",
				title: "Le Wi-Fi décroche",
				topicId: "wifi"
			},
			{
				id: "office",
				title: "Nouveau local ou nouveau réseau",
				topicId: "install"
			},
			{
				id: "web",
				title: "Il me faut un site",
				topicId: "site"
			},
			{
				id: "tool",
				title: "Il me faut un outil ou une appli",
				topicId: "app"
			},
			{
				id: "lost",
				title: "Je ne sais pas par où commencer",
				topicId: "audit"
			}
		],
		workPage: {
			kicker: "RÉALISATIONS",
			title: "Du travail déjà fait.",
			lede: "Pas un mur de logos inventés. Des pièces réelles : logiciel, validation, interfaces publiques. Le dépannage et le réseau se jugent sur la machine, pas sur une maquette."
		},
		cases: [
			{
				index: "01",
				title: "Messagerie temps réel",
				summary: "Application de conversation instantanée : messages en direct, comptes, et mise en ligne. Le genre de produit où le réseau et le code se voient en même temps.",
				points: [
					"Échanges en direct via WebSocket",
					"Authentification et sessions",
					"Données PostgreSQL, déploiement cloud"
				],
				stack: [
					"React",
					"Node.js",
					"WebSocket",
					"PostgreSQL",
					"Google Cloud"
				],
				links: []
			},
			{
				index: "02",
				title: "Moteur de validation",
				summary: "Moteur Java pour contrôler des déclarations d'activité de formation. Des règles explicites, des tests, une livraison en itérations courtes.",
				points: [
					"Règles de validation lisibles",
					"Jeux de tests sur les cas limites",
					"Suivi Agile, pas un gros bang final"
				],
				stack: [
					"Java",
					"Tests",
					"Agile"
				],
				links: []
			},
			{
				index: "03",
				title: "Interfaces publiques",
				summary: "Deux portfolios et un hub, du Gatsby hexagonal à l'interface React. La preuve que la vitrine peut être tenue, bilingue, et concrète.",
				points: [
					"V1 en français, design hexagonal, Gatsby",
					"V2 en anglais, React et Tailwind",
					"Hub qui relie les versions et les contacts"
				],
				stack: [
					"Gatsby",
					"React",
					"TypeScript",
					"Tailwind"
				],
				links: [
					{
						label: "Hub",
						href: "https://abdelazizjalal.dev"
					},
					{
						label: "Portfolio V2",
						href: "https://abdelazizjalalv2.netlify.app"
					},
					{
						label: "Portfolio V1",
						href: "https://abdelazizjalalv1.netlify.app"
					}
				]
			}
		],
		pricingPage: {
			kicker: "TARIFS",
			title: "Ordres de grandeur.",
			lede: "Pour se situer avant d'écrire. Chaque ligne est indicative, avant taxes (TPS et TVQ en sus), à Montréal. Le devis signé remplace la fourchette.",
			cta: "Demander un devis",
			foot: "Déplacement au-delà du proche Montréal : indiqué sur le devis. Pièces, licences et hébergement ne sont jamais glissés dans la main d'œuvre."
		},
		plans: [
			{
				id: "depan",
				name: "Dépannage",
				lede: "Postes Windows et Mac.",
				lines: [
					{
						name: "Diagnostic à distance",
						price: "49 $",
						detail: "Crédité si on intervient ensuite."
					},
					{
						name: "Intervention, première heure",
						price: "89 $",
						detail: "Sur site ou prise en main."
					},
					{
						name: "Remise en état",
						price: "dès 149 $",
						detail: "Lenteur, logiciels, nettoyage."
					},
					{
						name: "Données",
						price: "149 $ – 450 $",
						detail: "Selon le support. Sans garantie de miracle."
					},
					{
						name: "Montage",
						price: "dès 120 $",
						detail: "Main d'œuvre. Pièces à part."
					}
				]
			},
			{
				id: "reseau",
				name: "Réseau",
				lede: "Maison, bureau, petit commerce.",
				lines: [
					{
						name: "Audit Wi-Fi",
						price: "129 $",
						detail: "Couverture et causes des décrochages."
					},
					{
						name: "Installation",
						price: "dès 199 $",
						detail: "Routeur, invités, noms clairs."
					},
					{
						name: "Accès",
						price: "dès 180 $",
						detail: "Séparer les usages, fermer les oublis."
					},
					{
						name: "NAS & sauvegardes",
						price: "dès 249 $",
						detail: "Copies plus un essai de restauration."
					},
					{
						name: "Câblage",
						price: "sur devis",
						detail: "Selon les longueurs et les murs."
					}
				]
			},
			{
				id: "code",
				name: "Code",
				lede: "Du vitrine au sur-mesure.",
				lines: [
					{
						name: "Correctif ou audit",
						price: "dès 490 $",
						detail: "On ne réécrit pas par principe."
					},
					{
						name: "Automatisation",
						price: "dès 890 $",
						detail: "Un outil petit, branché sur l'existant."
					},
					{
						name: "Site vitrine",
						price: "dès 1 490 $",
						detail: "Pages, formulaire, mobile."
					},
					{
						name: "Application",
						price: "dès 4 900 $",
						detail: "Découpée en étapes arrêtables."
					},
					{
						name: "Gardiennage",
						price: "dès 149 $/mois",
						detail: "Mises à jour, sauvegardes, petites évolutions."
					}
				]
			}
		],
		about: {
			kicker: "À PROPOS",
			title: "Un informaticien, un atelier.",
			role: "Abdelaziz Jalal · analyste & développeur full stack",
			paragraphs: [
				"Adev n'est pas une enseigne anonyme. C'est le centre informatique d'Abdelaziz Jalal, à Montréal : le lieu où il prend les machines, les réseaux et les logiciels des gens qui n'ont pas d'équipe technique.",
				"Il est diplômé en informatique et génie logiciel, et analyste développeur à la PCU du Service de police de la Ville de Montréal. Le métier public reste le sien. Adev est l'atelier à côté : concret, sur rendez-vous, sans empiler les intermédiaires.",
				"Avant ça, le terrain : deux ans d'opérations en commerce (IGA, 2022–2024), et une première lecture d'entreprise en 2017. Utile le jour où le problème n'est pas le câble, mais la façon dont les gens s'en servent."
			],
			timelineTitle: "Repères",
			skillsTitle: "Ce qui est réellement en main"
		},
		timeline: [
			{
				when: "2017",
				title: "Observation",
				text: "Février–mars. Processus, outils, relation client. Une organisation vue de l'intérieur, brièvement et pour de vrai."
			},
			{
				when: "2022 — 2024",
				title: "Opérations, IGA",
				text: "Équipe, stocks, caisse, conflits. Le service au comptoir, pas seulement l'écran."
			},
			{
				when: "SPVM · PCU",
				title: "Analyste & développeur",
				text: "Analyse et développement full stack au Service de police de la Ville de Montréal."
			},
			{
				when: "Maintenant",
				title: "Adev",
				text: "Centre informatique. Code, réseau, dépannage. Montréal, français et anglais."
			}
		],
		skills: [
			{
				group: "Logiciel",
				items: [
					"TypeScript",
					"React",
					"Node.js",
					"Java",
					"PostgreSQL",
					"WebSocket"
				]
			},
			{
				group: "Interface",
				items: [
					"HTML / CSS",
					"Tailwind",
					"Sites responsives",
					"Formulaires"
				]
			},
			{
				group: "Atelier",
				items: [
					"Windows",
					"macOS",
					"Wi-Fi",
					"Sauvegardes",
					"Postes & périphériques"
				]
			},
			{
				group: "Mise en ligne",
				items: [
					"Google Cloud",
					"Authentification",
					"Déploiement"
				]
			}
		],
		profileLinks: [
			{
				label: "Hub",
				href: "https://abdelazizjalal.dev"
			},
			{
				label: "Portfolio V2",
				href: "https://abdelazizjalalv2.netlify.app"
			},
			{
				label: "GitHub",
				href: "https://github.com/Abdeljll"
			},
			{
				label: "LinkedIn",
				href: "https://www.linkedin.com/in/jalal-abdelaziz/"
			}
		],
		contact: {
			kicker: "CONTACT",
			title: "Écrire à l'atelier.",
			lede: "Le message reste sur cet appareil, puis part par votre messagerie vers abdelazizjalal7@icloud.com. Réponse visée sous un jour ouvré.",
			name: "Nom",
			email: "E-mail",
			phone: "Téléphone",
			service: "Métier",
			message: "Message",
			optional: "facultatif",
			send: "Enregistrer le ticket",
			namePh: "Votre nom",
			emailPh: "vous@exemple.com",
			phonePh: "514…",
			messagePh: "Ce qui bloque, depuis quand, et ce que vous avez déjà essayé.",
			errName: "Indiquez un nom.",
			errEmail: "Indiquez un e-mail valide.",
			errMessage: "Quelques lignes suffisent, mais pas zéro.",
			successTitle: "Ticket enregistré sur cet appareil.",
			successBody: "Ouvrez votre messagerie pour l'envoyer, ou copiez le texte.",
			mail: "Ouvrir l'e-mail",
			copy: "Copier le texte",
			copied: "Copié",
			another: "Autre message",
			asideTitle: "Direct",
			emailLabel: "E-mail",
			placeLabel: "Où",
			place: "Montréal · sur rendez-vous · à distance possible",
			reply: "Réponse visée sous un jour ouvré.",
			ticketsTitle: "Tickets sur cet appareil",
			ticketsEmpty: "Aucun ticket enregistré dans ce navigateur.",
			remove: "Retirer",
			ref: "Référence",
			services: [
				{
					id: "code",
					label: "Code"
				},
				{
					id: "reseau",
					label: "Réseau"
				},
				{
					id: "depan",
					label: "Dépannage"
				},
				{
					id: "mix",
					label: "Pas encore fixé"
				}
			]
		},
		notFound: {
			kicker: "404",
			title: "Cette adresse ne mène nulle part.",
			lede: "La page n'est pas sur le banc. Revenez à l'accueil, ou ouvrez un ticket.",
			home: "Accueil",
			ticket: "Ouvrir un ticket"
		}
	},
	en: {
		titles: {
			home: "Adev — Computer centre in Montréal",
			services: "Services — Adev",
			atelier: "Bench — open a ticket — Adev",
			work: "Work — Adev",
			pricing: "Pricing — Adev",
			about: "About — Adev",
			contact: "Contact — Adev"
		},
		skip: "Skip to content",
		nav: {
			services: "Services",
			atelier: "Bench",
			work: "Work",
			pricing: "Pricing",
			about: "About",
			contact: "Contact",
			ticket: "Open a ticket",
			openMenu: "Open menu",
			closeMenu: "Close menu"
		},
		footer: {
			blurb: "A computer centre in Montréal. Machines brought back, networks put in properly, and the software that was missing.",
			nav: "Map",
			visit: "Links",
			direct: "Direct",
			rights: "Adev · Montréal · by appointment",
			index: "CODE · NETWORK · REPAIR"
		},
		hero: {
			kicker: "ADEV · COMPUTER CENTRE · MONTRÉAL",
			titleLead: "The machine, the network,",
			titleEm: "and the code.",
			lede: "Adev is Abdelaziz Jalal's bench. Three trades, one desk: repair a machine, steady a network, or build the application you actually need.",
			primary: "Open a ticket",
			secondary: "See the services",
			terminal: `> adev status
  zone       montreal
  bench      by appointment
  trades     code · network · repair
  contact    abdelazizjalal7@icloud.com`
		},
		facts: [
			{
				k: "Zone",
				v: "Montréal"
			},
			{
				k: "Modes",
				v: "Bench · remote · on site"
			},
			{
				k: "Quote",
				v: "Before any work"
			},
			{
				k: "Languages",
				v: "Français · English"
			}
		],
		rack: {
			title: "RACK-01 · ADEV LAB",
			live: "BY APPT",
			rows: [
				{
					id: "code",
					hash: "code",
					index: "01",
					name: "CODE",
					line: "Sites, apps, tools"
				},
				{
					id: "reseau",
					hash: "reseau",
					index: "02",
					name: "NETWORK",
					line: "Wi-Fi, cabling, access"
				},
				{
					id: "depan",
					hash: "depan",
					index: "03",
					name: "REPAIR",
					line: "PCs, slowness, data"
				}
			]
		},
		homeServices: {
			kicker: "SYS.01 / TRADES",
			title: "What lands on the bench."
		},
		method: {
			kicker: "SYS.02 / METHOD",
			title: "Isolate it before you replace it.",
			lede: "No parts swapped on a hunch, no vague quote. The path is the same for a dead laptop and for an application.",
			steps: [
				{
					n: "01",
					title: "Ticket",
					text: "You describe what failed, or what you want built."
				},
				{
					n: "02",
					title: "Diagnosis",
					text: "Symptom versus cause. Remote, or in front of the machine."
				},
				{
					n: "03",
					title: "Quote",
					text: "A written range before the work. You decide."
				},
				{
					n: "04",
					title: "Work",
					text: "Repair, network, or development. One thread, not three vendors."
				},
				{
					n: "05",
					title: "Write-up",
					text: "What was done, what remains, and how to avoid the repeat."
				}
			]
		},
		founder: {
			kicker: "SYS.03 / FOUNDER",
			role: "Analyst & full-stack developer",
			title: "Abdelaziz Jalal",
			lede: "Graduate in computer science and software engineering. Analyst and developer with the SPVM's PCU. Adev is his computer centre in Montréal: the same care, for people and small teams who don't have an internal IT desk.",
			cta: "The path"
		},
		teaser: {
			kicker: "SYS.04 / SCALE",
			title: "Ranges, not surprises.",
			note: "Indicative, before tax. The written quote wins.",
			cta: "All pricing",
			items: [
				{
					id: "depan",
					name: "Repair",
					price: "from $89",
					detail: "Diagnosis and bringing a machine back."
				},
				{
					id: "reseau",
					name: "Network",
					price: "from $129",
					detail: "Wi-Fi, setup, backups."
				},
				{
					id: "code",
					name: "Code",
					price: "from $1,490",
					detail: "A brochure site. Apps start higher."
				}
			]
		},
		band: {
			title: "Describe the fault. Or the project.",
			lede: "The bench returns a ticket and a range. The first exchange costs nothing.",
			primary: "Go to the bench",
			secondary: "Write directly"
		},
		servicesPage: {
			kicker: "SERVICES",
			title: "Three trades. One person.",
			lede: "Software, network, repair. You can hire just one. Often the real fault sits across two of them."
		},
		blocks: [
			{
				id: "code",
				index: "01",
				name: "Code",
				promise: "Sites, applications, and the small tools that give hours back.",
				text: "Clear interfaces, data that holds, a launch without theatre. React, TypeScript, Node.js, Java — whatever the problem asks for, not whatever is fashionable.",
				items: [
					"A fast brochure site that works on a phone",
					"A custom web application",
					"Taking over a stalled project, bugs included",
					"Automation and small internal tools",
					"Launch, then a light watch after delivery"
				],
				cta: "Code ticket"
			},
			{
				id: "reseau",
				index: "02",
				name: "Network",
				promise: "Wi-Fi that stays up, separate access, copies that actually restore.",
				text: "Home, office, small shop. Coverage and bottlenecks first. Hardware second.",
				items: [
					"Wi-Fi survey and access-point placement",
					"Router, switch, guest network",
					"Simple separation of access",
					"NAS, backups, a restore test",
					"Names on machines so the next person can cope"
				],
				cta: "Network ticket"
			},
			{
				id: "depan",
				index: "03",
				name: "Repair",
				promise: "The machine that will not boot, drags, or shows nonsense.",
				text: "Windows and Mac. What can be fixed, what cannot, and what a replacement would cost — before a part is ordered.",
				items: [
					"No boot, black screen, reboot loop",
					"Slowness, heat, noise",
					"Malware, ads, a compromised account",
					"File recovery, with no magic promise",
					"Builds and upgrades, parts extra"
				],
				cta: "Repair ticket"
			}
		],
		faq: {
			title: "Straight answers",
			items: [
				{
					q: "Do you come on site?",
					a: "Yes, in and around Montréal, by appointment. A lot of software fixes and diagnoses happen remotely."
				},
				{
					q: "Is diagnosis billed?",
					a: "The first exchange to understand the need is free. If work is required, it is priced first. A paid diagnosis is credited when the job continues."
				},
				{
					q: "How fast?",
					a: "Repair often aims for 24 to 72 hours, depending on parts and the calendar. A site or an app starts with a scoping session, then a written plan."
				},
				{
					q: "What about data?",
					a: "Nothing is copied without saying so. Temporary access is closed at the end. Tickets typed on this site stay in your browser until you send them."
				},
				{
					q: "Windows, Mac, both?",
					a: "Both, and the network between them. A dead motherboard or a rare part may go through a partner shop. That is said before a date is promised."
				}
			]
		},
		atelier: {
			kicker: "BENCH",
			title: "Open a ticket.",
			lede: "Four questions. You leave with a reference and a range. It is not the quote yet: it is the right trade, and the scale.",
			need: "What should we look at?",
			detail: "Be specific.",
			when: "For when?",
			result: "Ticket",
			back: "Back",
			restart: "Start over",
			toContact: "Continue to contact",
			serviceLabel: "Trade",
			rangeLabel: "Indicative range",
			fromLabel: "from",
			whenLabel: "Timing",
			credit: "Before tax, in Montréal. Adjusted after diagnosis."
		},
		needs: [
			{
				id: "code",
				title: "Code",
				text: "A site, an app, a tool, a bug."
			},
			{
				id: "reseau",
				title: "Network",
				text: "Wi-Fi, setup, access, backups."
			},
			{
				id: "depan",
				title: "Repair",
				text: "A computer that refuses to cooperate."
			},
			{
				id: "unsure",
				title: "Not sure",
				text: "The symptom is clear. The cause is not."
			}
		],
		whens: [
			{
				id: "now",
				title: "As soon as possible",
				text: "A first reply the same day if the bench is free."
			},
			{
				id: "week",
				title: "This week",
				text: "A slot proposed within a few days."
			},
			{
				id: "plan",
				title: "Planned project",
				text: "We scope it before pricing the detail."
			}
		],
		topics: [
			{
				id: "boot",
				service: "depan",
				title: "Will not boot",
				text: "Black screen, loop, no sign of life. Power, disk, and startup are tested before anyone talks parts.",
				low: 89,
				high: 189,
				note: "Parts extra if the hardware is dead."
			},
			{
				id: "slow",
				service: "depan",
				title: "Slow, hot, loud",
				text: "Dust, disk, memory, or a dozen apps at startup. Measured before any wipe.",
				low: 89,
				high: 220,
				note: "A new drive is priced separately."
			},
			{
				id: "virus",
				service: "depan",
				title: "Malware, ads, takeover",
				text: "Cleanup, accounts, and what has to change so it does not return next week.",
				low: 99,
				high: 249,
				note: "Serious ransomware is named as such."
			},
			{
				id: "data",
				service: "depan",
				title: "Lost files",
				text: "Recovery depends on the drive. No miracle promised: we say what is still readable.",
				low: 149,
				high: 450,
				note: "A clicking drive may need a specialist lab."
			},
			{
				id: "build",
				service: "depan",
				title: "Build or upgrade",
				text: "A machine sized for the real use. Labour here, parts separate.",
				low: 120,
				high: null,
				note: "Hardware is chosen with you, not pushed."
			},
			{
				id: "wifi",
				service: "reseau",
				title: "Unstable Wi-Fi",
				text: "A coverage read, placement, and mesh only if one access point is not enough.",
				low: 129,
				high: 390,
				note: "Access points billed extra if we supply them."
			},
			{
				id: "install",
				service: "reseau",
				title: "New installation",
				text: "Router, switch, clear names, a guest network. A simple plan someone else can pick up.",
				low: 199,
				high: null,
				note: "Long cable runs are quoted apart."
			},
			{
				id: "secu",
				service: "reseau",
				title: "Access and security",
				text: "Separate guests, work, and gadgets. Close the access everyone forgot.",
				low: 180,
				high: null,
				note: "Not a regulatory compliance audit."
			},
			{
				id: "nas",
				service: "reseau",
				title: "NAS and backups",
				text: "Copies, permissions, and a restore test. An untested backup is not a backup.",
				low: 249,
				high: null,
				note: "Drives extra."
			},
			{
				id: "site",
				service: "code",
				title: "Brochure site",
				text: "Clear pages, a form, mobile. Enough to be found and contacted, without a platform.",
				low: 1490,
				high: null,
				note: "Copy and photos supplied, or scoped together."
			},
			{
				id: "app",
				service: "code",
				title: "Custom application",
				text: "A flow, data, a launch. Cut into stages you can stop.",
				low: 4900,
				high: null,
				note: "Scoping fixes the rest of the number."
			},
			{
				id: "fix",
				service: "code",
				title: "Bug or rebuild",
				text: "A short audit of what exists, then fixes. Not a rewrite by reflex.",
				low: 490,
				high: null,
				note: "The audit is credited if the work continues."
			},
			{
				id: "auto",
				service: "code",
				title: "Automation",
				text: "The file copied by hand, the email sent ten times, the sheet that lies. A small tool you can keep.",
				low: 890,
				high: null,
				note: "Hooked to what you already use."
			},
			{
				id: "audit",
				service: "mix",
				title: "Full read",
				text: "When everything seems connected. A short diagnosis of what is actually blocking, and which trade goes first.",
				low: 49,
				high: 129,
				note: "Credited if a job follows."
			}
		],
		symptoms: [
			{
				id: "black",
				title: "Black screen or will not boot",
				topicId: "boot"
			},
			{
				id: "crawl",
				title: "Everything is slow",
				topicId: "slow"
			},
			{
				id: "ads",
				title: "Ads, malware, a strange account",
				topicId: "virus"
			},
			{
				id: "drop",
				title: "Wi-Fi keeps dropping",
				topicId: "wifi"
			},
			{
				id: "office",
				title: "New space or new network",
				topicId: "install"
			},
			{
				id: "web",
				title: "I need a website",
				topicId: "site"
			},
			{
				id: "tool",
				title: "I need a tool or an app",
				topicId: "app"
			},
			{
				id: "lost",
				title: "I don't know where to start",
				topicId: "audit"
			}
		],
		workPage: {
			kicker: "WORK",
			title: "Work already done.",
			lede: "Not a wall of invented logos. Real pieces: software, validation, public interfaces. Repair and network are judged on the machine, not on a mockup."
		},
		cases: [
			{
				index: "01",
				title: "Realtime messaging",
				summary: "An instant-conversation app: live messages, accounts, and a cloud launch. The kind of product where network and code show up together.",
				points: [
					"Live exchange over WebSocket",
					"Authentication and sessions",
					"PostgreSQL data, cloud deploy"
				],
				stack: [
					"React",
					"Node.js",
					"WebSocket",
					"PostgreSQL",
					"Google Cloud"
				],
				links: []
			},
			{
				index: "02",
				title: "Validation engine",
				summary: "A Java engine that checks training-activity declarations. Explicit rules, tests, delivery in short iterations.",
				points: [
					"Readable validation rules",
					"Tests around the edge cases",
					"Agile delivery, not a big-bang ending"
				],
				stack: [
					"Java",
					"Tests",
					"Agile"
				],
				links: []
			},
			{
				index: "03",
				title: "Public interfaces",
				summary: "Two portfolios and a hub, from a hexagonal Gatsby site to the React interface. Proof a storefront can stay concrete, and bilingual.",
				points: [
					"V1 in French, hexagonal layout, Gatsby",
					"V2 in English, React and Tailwind",
					"A hub that ties versions and contact together"
				],
				stack: [
					"Gatsby",
					"React",
					"TypeScript",
					"Tailwind"
				],
				links: [
					{
						label: "Hub",
						href: "https://abdelazizjalal.dev"
					},
					{
						label: "Portfolio V2",
						href: "https://abdelazizjalalv2.netlify.app"
					},
					{
						label: "Portfolio V1",
						href: "https://abdelazizjalalv1.netlify.app"
					}
				]
			}
		],
		pricingPage: {
			kicker: "PRICING",
			title: "Scale, written down.",
			lede: "So you can place yourself before writing. Every line is indicative, before tax (GST and QST extra), in Montréal. The signed quote replaces the range.",
			cta: "Ask for a quote",
			foot: "Travel beyond central Montréal is on the quote. Parts, licences, and hosting are never folded into labour."
		},
		plans: [
			{
				id: "depan",
				name: "Repair",
				lede: "Windows and Mac machines.",
				lines: [
					{
						name: "Remote diagnosis",
						price: "$49",
						detail: "Credited if work follows."
					},
					{
						name: "First hour on the job",
						price: "$89",
						detail: "On site or remote control."
					},
					{
						name: "Bring-back",
						price: "from $149",
						detail: "Slowness, software, cleanup."
					},
					{
						name: "Data",
						price: "$149 – $450",
						detail: "Depends on the drive. No miracle clause."
					},
					{
						name: "Build",
						price: "from $120",
						detail: "Labour. Parts separate."
					}
				]
			},
			{
				id: "reseau",
				name: "Network",
				lede: "Home, office, small shop.",
				lines: [
					{
						name: "Wi-Fi survey",
						price: "$129",
						detail: "Coverage and why it drops."
					},
					{
						name: "Installation",
						price: "from $199",
						detail: "Router, guests, clear names."
					},
					{
						name: "Access",
						price: "from $180",
						detail: "Separate uses, close leftovers."
					},
					{
						name: "NAS & backups",
						price: "from $249",
						detail: "Copies plus a restore test."
					},
					{
						name: "Cabling",
						price: "quoted",
						detail: "Depends on runs and walls."
					}
				]
			},
			{
				id: "code",
				name: "Code",
				lede: "From a brochure site to custom software.",
				lines: [
					{
						name: "Fix or audit",
						price: "from $490",
						detail: "Not a rewrite on principle."
					},
					{
						name: "Automation",
						price: "from $890",
						detail: "A small tool on what you have."
					},
					{
						name: "Brochure site",
						price: "from $1,490",
						detail: "Pages, form, mobile."
					},
					{
						name: "Application",
						price: "from $4,900",
						detail: "Cut into stages you can stop."
					},
					{
						name: "Care plan",
						price: "from $149/mo",
						detail: "Updates, backups, small changes."
					}
				]
			}
		],
		about: {
			kicker: "ABOUT",
			title: "One computer person. One bench.",
			role: "Abdelaziz Jalal · analyst & full-stack developer",
			paragraphs: [
				"Adev is not an anonymous brand. It is Abdelaziz Jalal's computer centre in Montréal: where he takes on the machines, networks, and software of people who don't have a technical team.",
				"He holds a degree in computer science and software engineering, and works as an analyst-developer with the PCU at the Service de police de la Ville de Montréal. That role stays his. Adev is the bench beside it: concrete, by appointment, without a stack of middlemen.",
				"Before that, the floor: two years of retail operations (IGA, 2022–2024), and a first look inside a company in 2017. Useful on the day the problem is not the cable, but how people use it."
			],
			timelineTitle: "Markers",
			skillsTitle: "What is actually in hand"
		},
		timeline: [
			{
				when: "2017",
				title: "Observation",
				text: "February–March. Process, tools, customers. An organisation seen from inside, briefly and for real."
			},
			{
				when: "2022 — 2024",
				title: "Operations, IGA",
				text: "Team, stock, till, conflict. Counter service, not only the screen."
			},
			{
				when: "SPVM · PCU",
				title: "Analyst & developer",
				text: "Analysis and full-stack development at the Service de police de la Ville de Montréal."
			},
			{
				when: "Now",
				title: "Adev",
				text: "Computer centre. Code, network, repair. Montréal, French and English."
			}
		],
		skills: [
			{
				group: "Software",
				items: [
					"TypeScript",
					"React",
					"Node.js",
					"Java",
					"PostgreSQL",
					"WebSocket"
				]
			},
			{
				group: "Interface",
				items: [
					"HTML / CSS",
					"Tailwind",
					"Responsive sites",
					"Forms"
				]
			},
			{
				group: "Bench",
				items: [
					"Windows",
					"macOS",
					"Wi-Fi",
					"Backups",
					"PCs & peripherals"
				]
			},
			{
				group: "Shipping",
				items: [
					"Google Cloud",
					"Authentication",
					"Deployment"
				]
			}
		],
		profileLinks: [
			{
				label: "Hub",
				href: "https://abdelazizjalal.dev"
			},
			{
				label: "Portfolio V2",
				href: "https://abdelazizjalalv2.netlify.app"
			},
			{
				label: "GitHub",
				href: "https://github.com/Abdeljll"
			},
			{
				label: "LinkedIn",
				href: "https://www.linkedin.com/in/jalal-abdelaziz/"
			}
		],
		contact: {
			kicker: "CONTACT",
			title: "Write to the bench.",
			lede: "The message stays on this device, then leaves through your mail app to abdelazizjalal7@icloud.com. A reply is aimed for within one business day.",
			name: "Name",
			email: "Email",
			phone: "Phone",
			service: "Trade",
			message: "Message",
			optional: "optional",
			send: "Save the ticket",
			namePh: "Your name",
			emailPh: "you@example.com",
			phonePh: "514…",
			messagePh: "What failed, since when, and what you already tried.",
			errName: "Add a name.",
			errEmail: "Add a valid email.",
			errMessage: "A few lines are enough, but not none.",
			successTitle: "Ticket saved on this device.",
			successBody: "Open your mail app to send it, or copy the text.",
			mail: "Open email",
			copy: "Copy text",
			copied: "Copied",
			another: "Another message",
			asideTitle: "Direct",
			emailLabel: "Email",
			placeLabel: "Where",
			place: "Montréal · by appointment · remote possible",
			reply: "A reply is aimed for within one business day.",
			ticketsTitle: "Tickets on this device",
			ticketsEmpty: "No ticket saved in this browser.",
			remove: "Remove",
			ref: "Reference",
			services: [
				{
					id: "code",
					label: "Code"
				},
				{
					id: "reseau",
					label: "Network"
				},
				{
					id: "depan",
					label: "Repair"
				},
				{
					id: "mix",
					label: "Not sure yet"
				}
			]
		},
		notFound: {
			kicker: "404",
			title: "This address goes nowhere.",
			lede: "That page is not on the bench. Back to the start, or open a ticket.",
			home: "Home",
			ticket: "Open a ticket"
		}
	}
};
var EMAIL = "abdelazizjalal7@icloud.com";
var I18nContext = (0, import_react.createContext)(null);
var KEY = "adev-lang";
function I18nProvider({ children }) {
	const [lang, setLangState] = (0, import_react.useState)("fr");
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem(KEY);
		if (saved === "en" || saved === "fr") setLangState(saved);
	}, []);
	(0, import_react.useEffect)(() => {
		document.documentElement.lang = lang;
	}, [lang]);
	const setLang = (next) => {
		setLangState(next);
		localStorage.setItem(KEY, next);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I18nContext.Provider, {
		value: {
			lang,
			setLang,
			t: dict[lang]
		},
		children
	});
}
function useI18n() {
	const value = (0, import_react.useContext)(I18nContext);
	if (!value) throw new Error("useI18n outside provider");
	return value;
}
//#endregion
export { I18nProvider as n, useI18n as r, EMAIL as t };
