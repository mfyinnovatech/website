import type { LandingCopy } from "./landing-pages.en";

/* Market landing pages — French. Facts only from what the site already states
   or verified public sources; no pricing or payment terms. */

export const landingPagesFr: Record<string, LandingCopy> = {
  "partenaire-odoo-france": {
    seoTitle: "Partenaire Odoo France : intégration ERP pour PME",
    metaDescription:
      "Partenaire Odoo pour les PME en France : intégration ERP, plan comptable PCG, export FEC, facturation électronique et modules sur mesure, à distance.",
    eyebrow: "Partenaire Odoo · France",
    h1: "Votre partenaire Odoo en France, du premier atelier à la clôture mensuelle.",
    lead: "Un intégrateur Odoo officiel qui déploie, adapte et fait évoluer l’ERP des PME françaises, avec une comptabilité paramétrée correctement dès le départ.",
    answer:
      "MFY Innovatech est un partenaire officiel Odoo qui accompagne à distance les PME en France, ainsi qu’en Belgique, en Suisse et au Luxembourg. Notre équipe assure l’intégration ERP de bout en bout : ventes, stock, achats, comptabilité, production et RH, avec la localisation française d’Odoo (plan comptable PCG et export FEC), la préparation à la facturation électronique et les modules sur mesure. Une première phase ciblée est généralement mise en service en 8 à 14 semaines.",
    pointsLabel: "Pensé pour la France",
    pointsTitle: "Ce qu’une PME française attend de son ERP, dès le premier jour.",
    points: [
      { title: "PCG et export FEC", text: "La localisation française d’Odoo fournit le plan comptable général et l’export du fichier des écritures comptables. Nous les paramétrons et les testons avec votre expert-comptable avant la première écriture." },
      { title: "Facturation électronique", text: "La réception est obligatoire depuis le 1er septembre 2026 ; l’émission suivra le 1er septembre 2027 pour les PME et micro-entreprises. Nous intégrons la plateforme agréée au cadrage du projet." },
      { title: "Un périmètre écrit, par phases", text: "Applications, connecteurs, données à reprendre et critères de fin de phase sont écrits avant le paramétrage, avec une première phase proche du standard." },
      { title: "Un suivi après la mise en service", text: "Nous restons présents jusqu’à la première clôture mensuelle et au-delà : nouvelles applications, montées de version et évolutions." },
    ],
    servicesTitle: "Nos services autour de votre ERP Odoo.",
    faqs: [
      { q: "MFY Innovatech a-t-il un bureau en France ?", a: "Non. MFYINNOVATECH LLC est une société immatriculée aux États-Unis qui travaille entièrement à distance, sans bureau en France. Les ateliers, la formation et le suivi se font en visioconférence, sur des plages horaires définies avec vous." },
      { q: "Dans quelle langue se déroule le projet ?", a: "La langue du projet est convenue dès le départ ; l’anglais est notre langue de travail standard. L’interface et les documents d’Odoo peuvent, eux, être en français." },
      { q: "Quelles sont les dates de la facturation électronique ?", a: "Depuis le 1er septembre 2026, toutes les entreprises assujetties à la TVA doivent pouvoir recevoir des factures électroniques, et les grandes entreprises et ETI doivent en émettre. Les PME et micro-entreprises devront en émettre à partir du 1er septembre 2027. Les factures transitent par une plateforme agréée : vérifiez votre situation avec votre expert-comptable ou sur impots.gouv.fr." },
      { q: "Odoo est-il adapté à la comptabilité française ?", a: "Oui. Odoo propose une localisation française avec le plan comptable PCG et l’export FEC. Encore faut-il bien la paramétrer : nous validons le plan comptable, les taxes et les journaux avec votre expert-comptable avant toute saisie." },
      { q: "Combien de temps prend l’intégration d’Odoo dans une PME ?", a: "Une première phase ciblée est généralement mise en service en 8 à 14 semaines. Les délais s’allongent lorsque les données sont de mauvaise qualité, que chaque processus est personnalisé ou que personne ne porte le projet en interne." },
      { q: "Pouvez-vous reprendre un Odoo installé par un autre intégrateur ?", a: "Oui. Nous auditons le paramétrage, les données et les développements spécifiques, décidons avec vous de ce qu’il faut garder et corrigeons les erreurs avant tout ajout." },
      { q: "Intervenez-vous en Belgique, en Suisse et au Luxembourg ?", a: "Oui, à distance également. Chaque pays a ses propres règles comptables et de TVA : nous les recensons au cadrage et vous les faites valider par votre expert-comptable avant la mise en service." },
    ],
  },
  "developpement-logiciel-sur-mesure-france": {
    seoTitle: "Développement logiciel sur mesure en France | Web & mobile",
    metaDescription:
      "Développement logiciel sur mesure pour les entreprises en France : applications métier, SaaS, mobile, IA et intégrations. Le code source vous appartient.",
    eyebrow: "Logiciel sur mesure · France",
    h1: "Développement logiciel sur mesure pour les entreprises en France.",
    lead: "Applications métier, plateformes SaaS, applications mobiles, IA et intégrations : une seule équipe, à distance, du cadrage écrit à l’exploitation.",
    answer:
      "MFY Innovatech est une société de développement logiciel sur mesure qui travaille à distance avec les entreprises en France, en Belgique, en Suisse et au Luxembourg. Notre équipe conçoit des applications métier et des plateformes SaaS, des applications iOS et Android, des solutions d’IA et des intégrations avec votre ERP ou votre CRM. Le périmètre et les jalons sont validés par écrit avant le développement, et le code source vous est remis à la livraison.",
    pointsLabel: "Pourquoi nous choisir",
    pointsTitle: "Un logiciel à vos mesures, et qui vous appartient.",
    points: [
      { title: "Pensé pour votre métier", text: "Nous partons de vos processus réels pour remplacer tableurs, doubles saisies et outils isolés par une application métier que vos équipes adoptent." },
      { title: "Un périmètre écrit avant le code", text: "Fonctionnalités, architecture, jalons et critères de réussite sont validés par écrit. Si le besoin change, l’estimation est actualisée avant de poursuivre." },
      { title: "Le code source vous appartient", text: "À la livraison, vous recevez les dépôts de code et tout ce qu’il faut pour faire fonctionner le logiciel, pas seulement un accès." },
      { title: "Logiciel et ERP, une seule équipe", text: "Partenaire officiel Odoo, nous relions votre application à votre ERP, à votre CRM et à votre boutique en ligne, pour que chaque donnée ne soit saisie qu’une fois." },
    ],
    servicesTitle: "Ce que nous développons pour vous.",
    faqs: [
      { q: "MFY Innovatech est-elle une société française ?", a: "Non. MFYINNOVATECH LLC est immatriculée aux États-Unis et travaille entièrement à distance, sans bureau en France. Les réunions se tiennent en visioconférence, sur des plages horaires définies avec vous." },
      { q: "Dans quelle langue travaillez-vous ?", a: "La langue du projet est convenue dès le départ ; l’anglais est notre langue de travail standard. L’interface de votre application peut être développée en français." },
      { q: "Avez-vous déjà des clients en France ?", a: "Oui. Heykiz, e-commerce beauté en France, compte parmi nos clients, aux côtés d’entreprises d’Europe, d’Amérique du Nord, du Golfe, d’Afrique et d’Australie." },
      { q: "Logiciel sur mesure ou solution standard : que choisir ?", a: "Si un logiciel standard ou un ERP couvre votre besoin avec peu d’adaptations, c’est souvent le meilleur choix, et nous vous le dirons. Le sur-mesure se justifie quand votre processus fait votre différence, ou quand vos équipes contournent l’outil au quotidien." },
      { q: "Pouvez-vous connecter l’application à nos outils existants ?", a: "Oui. Nous développons des API et des intégrations avec les ERP, CRM, boutiques en ligne, solutions de paiement et systèmes internes, et nous documentons chaque flux." },
      { q: "Pouvez-vous reprendre une application existante ?", a: "Souvent, oui. Nous auditons d’abord le code, décidons avec vous de ce qu’il faut garder et corriger, puis avançons par itérations courtes, avec un logiciel fonctionnel à chaque revue." },
      { q: "Comment démarrer un projet ?", a: "Écrivez-nous par e-mail, sur WhatsApp ou via le formulaire de contact. Le premier échange porte sur votre activité et vos objectifs ; le périmètre et les jalons sont ensuite validés par écrit avant tout développement." },
    ],
  },
};
