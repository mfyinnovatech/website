import type { ServicePageCopy } from "./service-pages.en";

/* Individual service pages — French. One entry per service slug in content.ts. */

export const servicePagesFr: Record<string, ServicePageCopy> = {
  "web-saas": {
    seoTitle: "Développement logiciel sur mesure",
    metaDescription:
      "MFY Innovatech conçoit et développe des applications web et plateformes SaaS sur mesure : React, Next.js, API typées et infrastructure évolutive.",
    h1: "Développement logiciel sur mesure, conçu pour tenir la charge réelle.",
    lead: "Nous concevons et développons des applications web et des plateformes SaaS multi-tenant, du premier schéma d’architecture à la mise en production, puis nous restons pour les exploiter.",
    answer:
      "MFY Innovatech est une société de développement logiciel sur mesure qui crée des applications web et des plateformes SaaS pour les entreprises en croissance. Nous travaillons avec React, Next.js, Node et Postgres, rédigeons le périmètre et l’architecture avant de coder, et vous remettons les dépôts de code en fin de projet.",
    fit: [
      "Les tableurs et les logiciels standards ne vous suffisent plus : il vous faut une application métier adaptée à vos processus.",
      "Vous lancez un produit SaaS et avez besoin d’une architecture multi-tenant dès le premier jour.",
      "Vous avez un code existant à faire évoluer, à stabiliser ou à reconstruire.",
    ],
    deliverables: [
      { title: "Applications web", text: "Outils internes, portails et applications clients avec droits d’accès par rôle, en React et Next.js." },
      { title: "Plateformes SaaS", text: "Architecture multi-tenant, abonnements et parcours d’accueil, conçus pour évoluer du premier client au millième." },
      { title: "API et intégrations", text: "Des API typées qui relient votre produit aux solutions de paiement, ERP, CRM et outils que votre équipe utilise déjà." },
      { title: "Sites web et e-commerce", text: "Sites vitrines rapides et boutiques en ligne sous WordPress, WooCommerce, Kajabi ou en Next.js sur mesure." },
      { title: "Infrastructure et support", text: "Hébergement, supervision et mises en production organisés pour que le logiciel reste rapide et disponible après le lancement." },
    ],
    faqs: [
      { q: "Combien coûte le développement d’un logiciel sur mesure ?", a: "Tout dépend du périmètre : rôles utilisateurs, écrans, intégrations et existant. Nous validons d’abord par écrit le périmètre et les jalons : vous savez exactement ce qui sera construit avant le début des travaux." },
      { q: "Quelles technologies utilisez-vous ?", a: "Principalement React et Next.js côté front-end, Node et Postgres côté back-end, et WordPress ou WooCommerce lorsqu’un site de contenu convient mieux. La pile est choisie dans le périmètre écrit, avec les raisons de ce choix." },
      { q: "À qui appartient le code ?", a: "À vous. À la livraison, vous recevez les dépôts et tout ce qu’il faut pour faire fonctionner le logiciel, pas seulement un identifiant." },
      { q: "Pouvez-vous reprendre un projet existant ?", a: "Oui, souvent. Nous auditons d’abord le code, décidons avec vous de ce qu’il faut garder et corriger, puis avançons par itérations courtes, avec un logiciel fonctionnel à chaque revue." },
    ],
  },
  mobile: {
    seoTitle: "Développement d’applications iOS & Android",
    metaDescription:
      "Applications iOS et Android natives et multiplateformes en Flutter, React Native, Swift et Kotlin, de la première version à la publication et aux mises à jour.",
    h1: "Des applications iOS et Android natives dans l’âme, sur les deux plateformes.",
    lead: "Nous concevons, développons et publions des applications mobiles qui arrivent sur l’App Store et Google Play sans encombre, et restent maintenables pendant des années.",
    answer:
      "MFY Innovatech développe des applications iOS et Android avec Flutter et React Native pour un code unique et partagé, et avec Swift et Kotlin lorsque le natif s’impose. Nous prenons en charge le design, le développement, la publication sur les stores et les mises à jour, et le code source vous appartient.",
    fit: [
      "Vous voulez une seule application sur iOS et Android, sans payer deux équipes.",
      "Vos clients, vos salariés ou vos équipes terrain doivent pouvoir travailler depuis leur téléphone.",
      "Votre application a besoin d’une refonte, de nouvelles fonctionnalités ou d’une équipe de maintenance.",
    ],
    deliverables: [
      { title: "Applications multiplateformes", text: "Un seul code Flutter ou React Native pour iOS et Android, avec l’apparence et le comportement du natif." },
      { title: "Fonctions natives", text: "Swift et Kotlin pour l’appareil photo, les paiements, le mode hors ligne, les notifications et tout ce que la plateforme fait de mieux." },
      { title: "Back-ends et back-offices", text: "Les API, bases de données et tableaux de bord derrière l’application, pour gérer vous-même utilisateurs et contenus." },
      { title: "Publication sur les stores", text: "Fiches App Store et Google Play, soumissions et gestion des versions." },
      { title: "Maintenance et évolutions", text: "Mises à jour d’OS, nouvelles fonctionnalités et supervision après le lancement, pour que l’application suive l’évolution des téléphones." },
    ],
    faqs: [
      { q: "Flutter, React Native ou natif : que choisir ?", a: "Pour la plupart des applications d’entreprise, Flutter ou React Native couvre les deux plateformes avec un seul code, à moindre coût. Nous recommandons le natif en Swift ou Kotlin lorsque l’application dépend fortement des fonctions de l’appareil ou des performances, et nous justifions ce choix dans le périmètre écrit." },
      { q: "Combien de temps faut-il pour développer une application ?", a: "Cela dépend des écrans, des intégrations et du back-end. Après la phase de découverte, le périmètre écrit contient des jalons datés, et vous testez une version fonctionnelle à chaque revue." },
      { q: "Publiez-vous l’application sur les stores ?", a: "Oui. Nous préparons les fiches, soumettons l’application à validation et gérons les versions sur l’App Store et Google Play, depuis vos propres comptes développeur." },
      { q: "À qui appartiennent l’application et son code ?", a: "À vous. À la livraison, vous recevez les dépôts et les éléments des stores, et les applications restent dans vos comptes développeur." },
    ],
  },
  "ai-data": {
    seoTitle: "Développement IA et solutions de données",
    metaDescription:
      "Modèles d’IA, intégration de LLM, annotation de données et tableaux de bord BI qui répondent à de vraies questions métier. Une IA concrète et mesurée.",
    h1: "L’IA et les données au service de vraies questions métier.",
    lead: "Nous entraînons et affinons des modèles sur vos données, préparons ces données avec soin et les transformons en tableaux de bord que votre équipe consulte vraiment.",
    answer:
      "MFY Innovatech développe des solutions concrètes d’IA et de données : modèles sur mesure ou affinés, intégration de grands modèles de langage, annotation de données et tableaux de bord décisionnels. Nous partons d’un processus mesurable, maintenons une validation humaine sur tout ce qui modifie vos données et évaluons les résultats par rapport à l’indicateur fixé au départ.",
    fit: [
      "Vos données sont dans votre ERP, votre CRM ou des tableurs, mais vous n’en avez pas de lecture claire.",
      "Vous voulez l’IA pour une tâche précise, comme lire des documents ou prévoir la demande, pas pour l’effet de mode.",
      "Vous avez besoin de données d’entraînement annotées avec précision pour un modèle en cours de développement.",
    ],
    deliverables: [
      { title: "Entraînement et fine-tuning", text: "Des modèles entraînés ou affinés sur vos propres données pour la classification, la prévision et l’extraction." },
      { title: "Intégration de LLM", text: "Des fonctions basées sur de grands modèles de langage dans vos logiciels et votre ERP, avec validations et pistes d’audit." },
      { title: "Annotation de données", text: "Un étiquetage précis et cohérent de textes, d’images et de documents pour entraîner et évaluer les modèles." },
      { title: "Analytique et tableaux de bord BI", text: "Des tableaux de bord fondés sur un jeu de données propre, pour que chaque service lise les mêmes chiffres." },
      { title: "Capture de documents", text: "Factures fournisseurs, reçus et commandes lus automatiquement et préparés pour vérification humaine." },
    ],
    faqs: [
      { q: "Par où commencer avec l’IA en entreprise ?", a: "Par un processus et un indicateur, comme le délai de traitement des factures fournisseurs ou l’erreur de prévision. Nettoyez les données concernées, livrez une première version, mesurez-la pendant un mois, puis passez au processus suivant." },
      { q: "Peut-on laisser l’IA modifier nos données de gestion sans risque ?", a: "Uniquement avec une validation humaine. L’IA prépare, suggère et alerte ; une personne désignée approuve tout ce qui modifie les données de référence, passe en comptabilité ou mouvemente le stock." },
      { q: "Pouvez-vous ajouter de l’IA à notre ERP actuel ?", a: "Oui. Nous développons à côté de l’ERP, via son API : il reste la seule source de vérité, et les modèles peuvent être remplacés à mesure que de meilleurs apparaissent." },
      { q: "Proposez-vous l’annotation de données seule ?", a: "Oui. Nous annotons et préparons des jeux de données pour les équipes qui entraînent leurs propres modèles, selon des consignes validées et avec des contrôles qualité." },
    ],
  },
  "erp-odoo": {
    seoTitle: "Intégration ERP · Partenaire Odoo officiel",
    metaDescription:
      "Intégration ERP par MFY Innovatech, partenaire officiel Odoo : paramétrage comptable, multidevise, modules sur mesure, connecteurs et formation.",
    h1: "Une intégration ERP à laquelle votre service financier fera confiance.",
    lead: "Nous concevons, déployons et exploitons des systèmes ERP pour les entreprises en croissance, avec la rigueur comptable qui les garde conformes. Partenaire officiel Odoo, nous déployons Odoo là où il convient.",
    answer:
      "MFY Innovatech est un intégrateur ERP pour les entreprises en croissance : cartographie des processus, plan comptable et taxes, multidevise, reprise de données, modules sur mesure, connecteurs et formation par rôle. Partenaire officiel Odoo, nous rédigeons un périmètre par phases avant tout paramétrage et gardons la première phase proche du standard pour une mise en service plus rapide.",
    fit: [
      "Ventes, stock et comptabilité vivent dans des outils séparés, et quelqu’un les rapproche à la main.",
      "La clôture mensuelle prend des semaines au lieu de quelques jours.",
      "Vous avez déjà un ERP, mais il a été mal paramétré et personne ne se fie aux chiffres.",
    ],
    deliverables: [
      { title: "Découverte et cartographie des processus", text: "Vos processus, systèmes et données recensés avant tout paramétrage, avec un périmètre écrit et découpé en phases." },
      { title: "Paramétrage comptable", text: "Plan comptable, taxes et multidevise, paramétrés par des personnes qui clôturent des comptes." },
      { title: "Reprise de données", text: "Clients, fournisseurs, articles, factures en cours et stocks transférés, nettoyés et rapprochés." },
      { title: "Modules sur mesure et connecteurs", text: "Uniquement là où le standard ne convient pas : validations, rapports, connexions aux banques, au e-commerce et aux outils existants." },
      { title: "Formation et mise en service", text: "Formation par rôle sur vos propres données, plan de bascule et accompagnement jusqu’à la première clôture mensuelle." },
    ],
    faqs: [
      { q: "Êtes-vous partenaire officiel Odoo ?", a: "Oui. MFY Innovatech est partenaire officiel Odoo, et la plupart de nos projets ERP sont des intégrations Odoo. Nous le recommandons lorsqu’il convient à votre activité et le disons lorsqu’il ne convient pas." },
      { q: "Combien de temps dure une intégration ERP ?", a: "Une première phase ciblée est généralement mise en service en 8 à 14 semaines. Les délais s’allongent si les données sont de mauvaise qualité, si chaque processus est personnalisé ou si personne ne porte le projet en interne." },
      { q: "Pouvez-vous reprendre un ERP mal déployé ?", a: "C’est souvent le meilleur point de départ. Nous auditons l’existant, décidons avec vous de ce qu’il faut garder et corrigeons le paramétrage, les données et les rapports avant tout ajout." },
      { q: "Gérez-vous plusieurs langues et plusieurs devises ?", a: "Oui. Nous paramétrons des documents en plusieurs langues, le multidevise et la précision décimale avant toute saisie de transactions." },
    ],
  },
  "3d": {
    seoTitle: "Studio d’animation 3D de produits",
    metaDescription:
      "Animation 3D de produits photoréaliste, modélisation et visualisation industrielle pour lancements, investisseurs et e-commerce, réalisées en interne.",
    h1: "L’animation 3D qui vend votre produit avant sa sortie.",
    lead: "Films de produits photoréalistes, visualisation industrielle et rendus phares pour vos lancements, présentations aux investisseurs et boutiques en ligne, modélisés, éclairés et animés en interne.",
    answer:
      "MFY Innovatech est un studio d’animation 3D de produits. Nous modélisons, éclairons et animons vos produits dans Blender pour réaliser films de lancement, animations explicatives, visualisations industrielles et rendus e-commerce. Neuf productions ont été publiées à ce jour, des caissons médicaux hyperbares à l’emballage grand public, et vous recevez les fichiers de scènes natifs, pas seulement les rendus.",
    fit: [
      "Vous lancez un produit qui n’est pas encore fabriqué, ou difficile à filmer.",
      "Vous devez montrer le fonctionnement interne d’une machine ou d’un dispositif médical.",
      "Vous voulez des visuels produits cohérents, de qualité studio, pour votre boutique et vos publicités.",
    ],
    deliverables: [
      { title: "Films d’animation de produits", text: "Films de lancement et d’explication, avec mouvements de caméra, matières et lumières pensés pour le produit." },
      { title: "Modélisation 3D", text: "Des modèles fidèles à partir de fichiers CAO, de plans ou de photos de référence." },
      { title: "Visualisation industrielle", text: "Coupes et vues éclatées qui montrent le fonctionnement interne de vos équipements." },
      { title: "Rendus e-commerce", text: "Visuels phares et vues rotatives dans un style studio cohérent pour chaque produit." },
      { title: "Fichiers sources", text: "Scènes 3D natives livrées avec les rendus, pour que les futures modifications ne repartent pas de zéro." },
    ],
    faqs: [
      { q: "Que vous faut-il pour démarrer une animation 3D ?", a: "Des fichiers CAO sont l’idéal, mais des plans, des photos de référence ou un échantillon physique conviennent aussi. Nous validons les plans, le style et la durée dans un court brief avant la modélisation." },
      { q: "Pouvez-vous animer un produit qui n’existe pas encore ?", a: "Oui. La plupart de nos films présentent des produits avant ou autour de leur lancement, à partir de fichiers techniques et de références de design." },
      { q: "Recevons-nous les fichiers 3D ?", a: "Oui. À la livraison, vous recevez les fichiers de scènes natifs ainsi que les vidéos et images rendues." },
      { q: "Dans quels secteurs travaillez-vous ?", a: "Équipement médical, santé grand public, chaussure et emballage jusqu’ici. La même méthode s’applique à tout produit physique." },
    ],
  },
  "automation-cloud": {
    seoTitle: "Automatisation & intégration de systèmes",
    metaDescription:
      "Automatisation des processus, API sur mesure et conseil cloud pour connecter vos systèmes et supprimer les tâches manuelles : Zapier, Make, n8n et AWS.",
    h1: "Automatisation et intégrations : fini les tâches manuelles.",
    lead: "Nous connectons les systèmes que vous utilisez déjà, automatisons les échanges entre eux et gardons l’infrastructure cloud sobre, sécurisée et observable.",
    answer:
      "MFY Innovatech automatise les processus et intègre les systèmes d’entreprise : gains rapides avec Zapier, Make et n8n, API sur mesure lorsque les connecteurs standards ne suffisent pas, et conseil cloud sur AWS et d’autres plateformes. L’objectif : un seul flux de données entre vos outils, saisies une seule fois, avec des automatisations documentées et supervisées.",
    fit: [
      "Votre équipe ressaisit chaque jour les mêmes données dans plusieurs outils.",
      "Votre ERP, votre CRM, votre boutique et vos outils de paiement ne communiquent pas.",
      "Votre infrastructure ou votre facture cloud a grossi sans que personne n’en soit responsable.",
    ],
    deliverables: [
      { title: "Automatisation des processus", text: "Automatisations Zapier, Make et n8n pour les validations, les notifications, les rapports et les transmissions." },
      { title: "Intégrations et API sur mesure", text: "Des connexions fiables entre ERP, CRM, e-commerce, banque et systèmes internes." },
      { title: "Conseil cloud", text: "Revues d’architecture, de coûts et de sécurité, et infrastructure sur AWS et d’autres clouds." },
      { title: "Supervision et documentation", text: "Chaque automatisation est journalisée, surveillée et documentée, pour continuer à fonctionner quand les équipes changent." },
      { title: "Smart contracts", text: "Développement Web3 et smart contracts lorsque le besoin est réel." },
    ],
    faqs: [
      { q: "Zapier, Make, n8n ou code sur mesure : que choisir ?", a: "Les outils no-code sont le moyen le plus rapide d’automatiser des flux simples. Quand les volumes augmentent, que la logique se complique ou que les données sont sensibles, une intégration sur mesure coûte moins cher à exploiter et se maîtrise mieux. Notre recommandation se fait flux par flux." },
      { q: "Pouvez-vous connecter notre ERP à notre boutique en ligne ?", a: "Oui. Commandes, stock, clients et factures peuvent se synchroniser entre la boutique et l’ERP, sans double saisie." },
      { q: "Que se passe-t-il si une automatisation tombe en panne ?", a: "La journalisation et les alertes rendent l’incident immédiatement visible, et chaque flux est documenté pour être réparé rapidement par notre équipe ou la vôtre." },
      { q: "Travaillez-vous avec notre fournisseur cloud actuel ?", a: "Oui. Nous examinons l’existant, puis améliorons coûts, sécurité et supervision sur la plateforme que vous utilisez déjà." },
    ],
  },
  "finance-ops": {
    seoTitle: "Gestion financière & opérations comptables",
    metaDescription:
      "Opérations comptables, clients et fournisseurs, rapprochement bancaire, paie et reporting mensuel, dans votre ERP et par l’équipe qui l’intègre.",
    h1: "Vos opérations financières, par une équipe qui connaît votre ERP.",
    lead: "Des opérations comptables continues, alignées sur votre ERP, des comptes clients et fournisseurs à la clôture mensuelle et au reporting de gestion qui en découle.",
    answer:
      "MFY Innovatech assure les opérations financières des entreprises en croissance : opérations comptables courantes, comptes clients et fournisseurs, rapprochements bancaires, trésorerie, paie, contrôle interne, et chaque mois compte de résultat, bilan et reporting de gestion. La même équipe intégrant des ERP, tout se fait dans le vôtre et le mois se clôture à partir d’écritures déjà en place.",
    fit: [
      "Vous avez besoin de comptes fiables sans recruter une équipe interne complète.",
      "Votre clôture mensuelle est en retard, ou les chiffres ne se rapprochent pas.",
      "Vous avez un nouvel ERP et voulez y gérer correctement la comptabilité dès le premier jour.",
    ],
    deliverables: [
      { title: "Opérations comptables courantes", text: "Écritures quotidiennes, factures fournisseurs et factures clients enregistrées avec exactitude dans votre ERP." },
      { title: "Comptes clients et fournisseurs", text: "Factures émises et relancées, règlements fournisseurs planifiés, balance âgée sous contrôle." },
      { title: "Rapprochement bancaire et trésorerie", text: "Lignes bancaires rapprochées chaque mois et trésorerie visible avant qu’elle ne devienne un problème." },
      { title: "Paie et contrôle interne", text: "Paie traitée à temps, avec des validations et des contrôles qui résistent à un audit." },
      { title: "Reporting de gestion", text: "Compte de résultat, bilan et tableaux de gestion mensuels sur lesquels votre direction peut agir." },
    ],
    faqs: [
      { q: "Travaillez-vous dans notre ERP ?", a: "Oui. Tout se fait dans votre ERP : les rapports proviennent des mêmes données que le reste de l’entreprise. Si son paramétrage comptable doit être revu, nous le corrigeons aussi." },
      { q: "Quels rapports recevons-nous chaque mois ?", a: "Un compte de résultat, un bilan et un reporting de gestion défini avec vous, remis après chaque clôture mensuelle." },
      { q: "Pouvez-vous rattraper une comptabilité en retard ?", a: "Oui. Nous rapprochons et corrigeons d’abord les périodes passées, puis passons à une clôture mensuelle régulière." },
      { q: "Remplacez-vous notre expert-comptable ?", a: "Nous gérons les opérations courantes et travaillons aux côtés de votre expert-comptable ou de votre commissaire aux comptes, qui reste responsable des obligations légales." },
    ],
  },
  growth: {
    seoTitle: "Marketing digital & croissance de marque",
    metaDescription:
      "Positionnement de marque, campagnes marketing intégrées et gestion des réseaux sociaux avec une stratégie de contenu, rapportées en chiffres.",
    h1: "Une croissance digitale en chiffres, pas en adjectifs.",
    lead: "Positionnement de marque, campagnes intégrées et gestion des réseaux sociaux portée par une stratégie de contenu, par l’équipe qui construit aussi votre site et votre produit.",
    answer:
      "MFY Innovatech propose des services de croissance digitale : positionnement de marque, campagnes marketing intégrées, gestion des réseaux sociaux et stratégie de contenu. Les campagnes sont planifiées autour d’objectifs mesurables et rapportées en chiffres ; la même équipe créant sites, applications et films 3D, le contenu et le produit sont conçus ensemble.",
    fit: [
      "Vous avez un bon produit, mais votre marque et votre message manquent de clarté.",
      "Vos réseaux sociaux sont actifs, mais n’apportent pas de clients.",
      "Vous lancez un produit et voulez un site, des visuels et une campagne cohérents.",
    ],
    deliverables: [
      { title: "Positionnement de marque", text: "Un message, une cible et une direction visuelle clairs, qui vous distinguent." },
      { title: "Campagnes intégrées", text: "Des campagnes sur les moteurs de recherche, les réseaux sociaux et l’e-mail, avec des objectifs fixés avant le lancement." },
      { title: "Gestion des réseaux sociaux", text: "Planification, contenu et animation de communauté sur les canaux que vos clients utilisent." },
      { title: "Stratégie de contenu", text: "Un plan de contenu fondé sur les questions de vos clients, visuels 3D de produits compris." },
      { title: "Reporting", text: "Des rapports réguliers sur la portée, les leads et les ventes, avec les ajustements à prévoir." },
    ],
    faqs: [
      { q: "Quels canaux gérez-vous ?", a: "Ceux que vos clients utilisent, en général Instagram, LinkedIn, Facebook et Meta Ads, définis dans un plan de canaux validé au départ." },
      { q: "Comment mesurez-vous les résultats ?", a: "Nous fixons avant le lancement des objectifs de leads, de ventes ou d’inscriptions, et nous rendons compte par rapport à eux, pas seulement aux mentions « J’aime »." },
      { q: "Pouvez-vous aussi créer le site et les visuels ?", a: "Oui. La même équipe crée sites, applications et films 3D : campagnes et contenus sont conçus ensemble." },
      { q: "Travaillez-vous avec de petites entreprises ?", a: "Oui. Nous gérons ensemble site web, réseaux sociaux et marketing, pour des chefs d’entreprise comme pour des équipes plus importantes." },
    ],
  },
};
