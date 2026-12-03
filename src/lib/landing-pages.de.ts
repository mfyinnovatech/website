import type { LandingCopy } from "./landing-pages.en";

/* Market landing pages — German (formal Sie). Facts only from what the site already
   states or verified public sources; no pricing or payment terms. */

export const landingPagesDe: Record<string, LandingCopy> = {
  "odoo-partner-deutschland": {
    seoTitle: "Odoo Partner Deutschland: Odoo Implementierung & ERP",
    metaDescription:
      "Offizieller Odoo-Partner für Unternehmen in Deutschland: Odoo Implementierung mit SKR03/SKR04, DATEV-Export, E-Rechnung, Schnittstellen und Schulung.",
    eyebrow: "Odoo-Partner · Deutschland",
    h1: "Ihr Odoo Partner für Deutschland, von der Analyse bis zum Monatsabschluss.",
    lead: "Odoo Implementierung, Anpassung und Betreuung für den Mittelstand: Warenwirtschaft, Lager, Einkauf und Buchhaltung in einem System, remote umgesetzt vom Team eines offiziellen Odoo-Partners.",
    answer:
      "MFY Innovatech ist offizieller Odoo-Partner und führt Odoo remote für Unternehmen in Deutschland ein: Verkauf, Lager, Einkauf, Buchhaltung, Fertigung und Personal. Wir richten die deutsche Lokalisierung mit SKR03 oder SKR04 und DATEV-Export ein und stimmen E-Rechnung und GoBD-Themen mit Ihrem Steuerberater ab. Zu unseren Odoo-Kunden zählt die Corporate Fashion GmbH in Deutschland.",
    pointsLabel: "ERP-Einführung im Mittelstand",
    pointsTitle: "Was deutsche Unternehmen von Odoo brauchen.",
    points: [
      { title: "SKR03, SKR04 und DATEV", text: "Odoos deutsche Lokalisierung enthält die Kontenrahmen SKR03 und SKR04 sowie den DATEV-Export. Kontenplan und Übergabe stimmen wir vor der ersten Buchung mit Ihrem Steuerberater ab." },
      { title: "Bereit für die E-Rechnung", text: "Empfang, Versand und Ablage von E-Rechnungen im Format XRechnung oder ZUGFeRD gehören in den Projektumfang und werden vor dem Go-live getestet." },
      { title: "Warenwirtschaft aus einem Guss", text: "Verkauf, Lager, Einkauf und Buchhaltung arbeiten in einer Datenbank. Aus dem bestätigten Angebot werden Lieferung, Rechnung und Buchung, ohne doppelte Erfassung." },
      { title: "Schriftlicher Umfang in Phasen", text: "Apps, Schnittstellen und Datenmigration stehen fest, bevor konfiguriert wird. Phase eins bleibt nah am Odoo-Standard, und wir begleiten Sie über den ersten Monatsabschluss hinaus." },
    ],
    servicesTitle: "Leistungen rund um Ihr Odoo.",
    faqs: [
      { q: "Hat MFY Innovatech ein Büro in Deutschland?", a: "Nein. MFYINNOVATECH LLC ist in den USA registriert, arbeitet remote-first und hat kein Büro in Deutschland. Workshops, Schulungen und Betreuung laufen online, und gemeinsame Arbeitszeiten vereinbaren wir je Projekt." },
      { q: "In welcher Sprache läuft das Projekt?", a: "Die Projektsprache legen wir vor dem Start fest; Standard ist Englisch. Die Oberfläche von Odoo und Ihre Belege können auf Deutsch eingerichtet werden." },
      { q: "Wie lange dauert eine Odoo Implementierung?", a: "Eine klar abgegrenzte erste Phase geht typischerweise nach 8 bis 14 Wochen live. Länger dauert es, wenn Daten unsauber sind, jeder Prozess angepasst wird oder im Unternehmen niemand das Projekt verantwortet." },
      { q: "Was gilt ab 2027 für die E-Rechnung?", a: "Unternehmen in Deutschland müssen im inländischen B2B-Geschäft E-Rechnungen seit dem 1. Januar 2025 empfangen können. Ausstellen müssen sie Unternehmen mit mehr als 800.000 Euro Vorjahresumsatz ab dem 1. Januar 2027, alle übrigen im inländischen B2B-Geschäft ab dem 1. Januar 2028. Gängige Formate sind XRechnung und ZUGFeRD, ein einfaches PDF reicht nicht aus. Übergangsregeln klären Sie bitte mit Ihrem Steuerberater." },
      { q: "Funktioniert Odoo mit DATEV und GoBD?", a: "Die deutsche Lokalisierung von Odoo enthält einen DATEV-Export für die Übergabe an die Steuerkanzlei. GoBD-Anforderungen richten wir gemeinsam mit Ihrem Steuerberater ein, der sie fachlich beurteilt." },
      { q: "Übernehmen Sie ein bestehendes Odoo-System?", a: "Ja. Wir prüfen Konfiguration, Daten und Anpassungen, stimmen ab, was bleibt, und beheben Fehler, bevor Neues hinzukommt." },
      { q: "Arbeiten Sie auch für Österreich und die Schweiz?", a: "Anfragen aus Österreich und der Schweiz sind willkommen, die Zusammenarbeit läuft ebenfalls remote. Welche lokalen Anforderungen an Buchhaltung und Steuern gelten, klären wir vor der Konfiguration mit Ihnen und Ihrem Steuerberater oder Treuhänder." },
    ],
  },
  "individualsoftware-entwicklung-deutschland": {
    seoTitle: "Individualsoftware entwickeln lassen für Unternehmen",
    metaDescription:
      "Individualsoftware entwickeln lassen: Webanwendungen, SaaS, Apps, KI und Schnittstellen für Unternehmen in Deutschland, mit schriftlichem Projektumfang.",
    eyebrow: "Softwareentwicklung · Deutschland",
    h1: "Individualsoftware entwickeln lassen, die zu Ihren Prozessen passt.",
    lead: "Softwareentwicklung für Unternehmen in Deutschland: Webanwendungen, SaaS-Plattformen, Apps, Schnittstellen und KI, von einem Remote-Team mit schriftlich vereinbartem Umfang und klaren Meilensteinen.",
    answer:
      "MFY Innovatech entwickelt Individualsoftware für Unternehmen in Deutschland: Webanwendungen und SaaS-Plattformen mit React, Next.js, Node und Postgres, iOS- und Android-Apps sowie Schnittstellen und KI-Lösungen. Umfang, Architektur und Meilensteine stehen vor der ersten Codezeile schriftlich fest, und bei der Übergabe erhalten Sie die Repositories. Das Unternehmen ist in den USA registriert und arbeitet remote.",
    pointsLabel: "Softwareentwicklung für Unternehmen",
    pointsTitle: "Planbar entwickelt, vollständig übergeben.",
    points: [
      { title: "Erst der Umfang, dann der Code", text: "Anforderungen, Architektur, Meilensteine und Erfolgskennzahlen halten wir schriftlich fest. Ändert sich etwas, erhalten Sie eine neue Schätzung, bevor wir weitermachen." },
      { title: "Fortschritt, den Sie sehen", text: "Kurze Iterationen mit lauffähiger Software bei jedem Review. Sie beurteilen das Produkt, nicht eine Statuspräsentation." },
      { title: "Der Quellcode gehört Ihnen", text: "Bei der Übergabe erhalten Sie Repositories und alles, was zum Betrieb nötig ist, nicht nur einen Login." },
      { title: "Verbunden mit Ihren Systemen", text: "Typisierte APIs binden ERP, CRM, Zahlungsanbieter und vorhandene Werkzeuge an. Als offizieller Odoo-Partner kennen wir auch die Seite von Warenwirtschaft und Buchhaltung." },
    ],
    servicesTitle: "Was wir für Unternehmen entwickeln.",
    faqs: [
      { q: "Wann lohnt sich Individualsoftware statt Standardsoftware?", a: "Wenn Ihre Prozesse in kein Standardprodukt passen, Ihr Team Lücken mit Excel schließt oder die Software selbst Ihr Produkt ist. Deckt ein Standardsystem wie Odoo den Bedarf gut ab, sagen wir das offen." },
      { q: "Was kostet die Entwicklung individueller Software?", a: "Das hängt vom Umfang ab: Benutzerrollen, Masken, Schnittstellen und dem, was bereits vorhanden ist. Umfang und Meilensteine vereinbaren wir zuerst schriftlich, damit Sie wissen, was entwickelt wird." },
      { q: "Sitzt MFY Innovatech in Deutschland?", a: "Nein. MFYINNOVATECH LLC ist in den USA registriert, arbeitet remote-first und hat kein Büro in Deutschland. Besprechungen und Reviews finden online statt, gemeinsame Arbeitszeiten vereinbaren wir je Projekt." },
      { q: "Welche Projektsprache gilt?", a: "Die Projektsprache vereinbaren wir vor dem Start; Standard ist Englisch. Oberflächen und Inhalte Ihrer Software können auf Deutsch umgesetzt werden." },
      { q: "Mit welchen Technologien arbeiten Sie?", a: "Meist mit React, Next.js, Node und Postgres im Web, mit Flutter, React Native, Swift und Kotlin für Apps und mit Python für KI und Daten. Die Wahl begründen wir im schriftlichen Projektumfang." },
      { q: "Können Sie bestehende Software übernehmen?", a: "Oft ja. Wir prüfen zuerst die Codebasis, stimmen ab, was bleibt und was korrigiert wird, und arbeiten auf Wunsch mit Ihren Entwicklern zusammen." },
      { q: "Wie starten wir ein Projekt?", a: "Schreiben Sie uns per E-Mail oder über das Kontaktformular. Im ersten Gespräch geht es um Ihr Geschäft und Ihr Ziel, danach halten wir Umfang und Meilensteine schriftlich fest, bevor entwickelt wird." },
    ],
  },
};
