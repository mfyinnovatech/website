import type { ServicePageCopy } from "./service-pages.en";

/* Individual service pages — German (formal Sie). Same facts as the English file. */

export const servicePagesDe: Record<string, ServicePageCopy> = {
  "web-saas": {
    seoTitle: "Individualsoftware entwickeln lassen",
    metaDescription:
      "MFY Innovatech entwickelt individuelle Webanwendungen und SaaS-Plattformen: Frontends mit React und Next.js, typisierte APIs, skalierbare Infrastruktur.",
    h1: "Individualsoftware, die echter Last standhält.",
    lead: "Wir entwickeln Webanwendungen und mandantenfähige SaaS-Plattformen vom ersten Architekturdiagramm bis zum Produktivbetrieb und betreuen sie danach weiter.",
    answer:
      "MFY Innovatech entwickelt Individualsoftware: Webanwendungen und SaaS-Plattformen für wachsende Unternehmen. Wir arbeiten mit React, Next.js, Node und Postgres, halten Umfang und Architektur vor der ersten Codezeile schriftlich fest und übergeben zum Projektende die Repositories.",
    fit: [
      "Sie sind über Excel-Tabellen oder Standardsoftware hinausgewachsen und brauchen eine Lösung, die zu Ihren Prozessen passt.",
      "Sie bringen ein SaaS-Produkt auf den Markt und brauchen vom ersten Tag an eine mandantenfähige Architektur.",
      "Sie haben eine bestehende Codebasis und suchen ein Team, das sie erweitert, stabilisiert oder neu aufbaut.",
    ],
    deliverables: [
      { title: "Webanwendungen", text: "Interne Tools, Portale und Kundenanwendungen mit rollenbasierten Zugriffsrechten, entwickelt mit React und Next.js." },
      { title: "SaaS-Plattformen", text: "Mandantenfähige Architektur, Abonnements und Onboarding, ausgelegt auf Wachstum vom ersten bis zum tausendsten Kunden." },
      { title: "APIs und Schnittstellen", text: "Typisierte APIs, die Ihr Produkt mit Zahlungsanbietern, ERP, CRM und den Werkzeugen Ihres Teams verbinden." },
      { title: "Websites und E-Commerce", text: "Schnelle Unternehmensseiten und Onlineshops mit WordPress, WooCommerce, Kajabi oder individuell mit Next.js." },
      { title: "Infrastruktur und Betreuung", text: "Hosting, Monitoring und Releases so eingerichtet, dass die Software nach dem Start schnell und verfügbar bleibt." },
    ],
    faqs: [
      { q: "Was kostet die Entwicklung von Individualsoftware?", a: "Das hängt vom Umfang ab: Benutzerrollen, Masken, Schnittstellen und dem, was bereits vorhanden ist. Wir vereinbaren Umfang und Meilensteine zuerst schriftlich, damit Sie vor dem Start genau wissen, was entwickelt wird." },
      { q: "Mit welchen Technologien arbeiten Sie?", a: "Meist mit React und Next.js im Frontend, Node und Postgres im Backend sowie mit WordPress oder WooCommerce, wenn eine Content-Website besser passt. Die Technik legen wir mit Begründung im schriftlichen Projektumfang fest." },
      { q: "Wem gehört der Quellcode?", a: "Ihnen. Bei der Übergabe erhalten Sie die Repositories und alles, was zum Betrieb der Software nötig ist, nicht nur einen Login." },
      { q: "Können Sie ein laufendes Projekt übernehmen?", a: "Oft ja. Wir prüfen zuerst die Codebasis, stimmen ab, was bleibt und was korrigiert wird, und arbeiten dann in kurzen Iterationen mit lauffähiger Software bei jedem Review." },
    ],
  },
  mobile: {
    seoTitle: "App-Entwicklung für iOS & Android",
    metaDescription:
      "Native und plattformübergreifende iOS- und Android-Apps mit Flutter, React Native, Swift und Kotlin, vom ersten Release über die Stores bis zu Updates.",
    h1: "iOS- und Android-Apps, die sich überall nativ anfühlen.",
    lead: "Wir konzipieren, entwickeln und veröffentlichen Apps, die ohne Drama in App Store und Google Play kommen und über Jahre wartbar bleiben.",
    answer:
      "MFY Innovatech entwickelt iOS- und Android-Apps mit Flutter und React Native auf einer gemeinsamen Codebasis und mit Swift und Kotlin, wo nativer Code zählt. Wir übernehmen Design, Entwicklung, Store-Einreichung und Updates. Der Quellcode gehört Ihnen.",
    fit: [
      "Sie brauchen eine App für iOS und Android, ohne zwei Teams zu bezahlen.",
      "Ihre Kunden, Mitarbeitenden oder Außendienstteams sollen mit dem Smartphone arbeiten können.",
      "Ihre App braucht einen Neuaufbau, neue Funktionen oder ein Team für die Wartung.",
    ],
    deliverables: [
      { title: "Plattformübergreifende Apps", text: "Eine Codebasis in Flutter oder React Native, die auf iOS und Android läuft und sich nativ anfühlt." },
      { title: "Native Funktionen", text: "Swift und Kotlin für Kamera, Zahlungen, Offline-Modus, Benachrichtigungen und alles, was die Plattform am besten kann." },
      { title: "Backends und Verwaltung", text: "APIs, Datenbanken und Dashboards hinter der App, damit Sie Nutzer und Inhalte selbst verwalten." },
      { title: "Store-Veröffentlichung", text: "Einträge in App Store und Google Play, Einreichung zur Prüfung und Release-Management." },
      { title: "Wartung und Updates", text: "Betriebssystem-Updates, neue Funktionen und Monitoring nach dem Start, damit die App mit neuen Geräten Schritt hält." },
    ],
    faqs: [
      { q: "Flutter, React Native oder nativ: Was passt?", a: "Für die meisten Business-Apps liefern Flutter oder React Native beide Plattformen aus einer Codebasis zu geringeren Kosten. Natives Swift oder Kotlin empfehlen wir, wenn die App stark von Gerätefunktionen oder Leistung abhängt, und begründen die Wahl im schriftlichen Projektumfang." },
      { q: "Wie lange dauert die App-Entwicklung?", a: "Das hängt von Masken, Schnittstellen und Backend ab. Nach der Analyse erhalten Sie Meilensteine mit Terminen im schriftlichen Projektumfang und bei jedem Review eine lauffähige Version zum Testen." },
      { q: "Veröffentlichen Sie die App in den Stores?", a: "Ja. Wir bereiten die Einträge vor, reichen die App zur Prüfung ein und steuern Releases in App Store und Google Play über Ihre eigenen Entwicklerkonten." },
      { q: "Wem gehören die App und ihr Code?", a: "Ihnen. Bei der Übergabe erhalten Sie Repositories und Store-Materialien, und die Apps bleiben in Ihren Entwicklerkonten." },
    ],
  },
  "ai-data": {
    seoTitle: "KI-Entwicklung & Datenlösungen",
    metaDescription:
      "KI-Modelle, LLM-Integration, Datenannotation und BI-Dashboards für echte Geschäftsfragen. Praxistaugliche KI von MFY Innovatech, gemessen an Ergebnissen.",
    h1: "KI und Daten, die echte Geschäftsfragen beantworten.",
    lead: "Wir trainieren und optimieren Modelle mit Ihren Daten, bereiten diese sauber auf und machen daraus Dashboards, die Ihr Team wirklich öffnet.",
    answer:
      "MFY Innovatech entwickelt praxistaugliche KI- und Datenlösungen: eigene und feinabgestimmte Modelle, Integration von Sprachmodellen (LLM), Datenannotation und Business-Intelligence-Dashboards. Wir beginnen mit einem messbaren Ablauf, lassen jede Änderung an Ihren Daten von einem Menschen freigeben und messen das Ergebnis an der zu Beginn vereinbarten Kennzahl.",
    fit: [
      "In ERP, CRM oder Tabellen liegen Daten, aber niemand sieht klar, was sie aussagen.",
      "Sie möchten KI für eine konkrete Aufgabe wie Belegerfassung oder Bedarfsprognose, nicht als Schlagwort.",
      "Sie brauchen sauber annotierte Trainingsdaten für ein eigenes Modell.",
    ],
    deliverables: [
      { title: "Modelltraining und Fine-Tuning", text: "Modelle, die mit Ihren eigenen Daten für Klassifikation, Prognose und Datenextraktion trainiert oder abgestimmt werden." },
      { title: "LLM-Integration", text: "Funktionen auf Basis großer Sprachmodelle in Ihrer Software und Ihrem ERP, mit Freigaben und nachvollziehbarem Protokoll." },
      { title: "Datenannotation", text: "Präzise, einheitliche Annotation von Texten, Bildern und Dokumenten für Training und Bewertung von Modellen." },
      { title: "Analytics und BI-Dashboards", text: "Dashboards auf einer sauberen Datenbasis, damit jede Abteilung dieselben Zahlen liest." },
      { title: "Belegerfassung", text: "Eingangsrechnungen, Quittungen und Bestellungen werden automatisch ausgelesen und als Entwurf zur Prüfung vorgelegt." },
    ],
    faqs: [
      { q: "Womit sollte ein Unternehmen bei KI anfangen?", a: "Mit einem Ablauf und einer Kennzahl, etwa der Bearbeitungszeit von Eingangsrechnungen oder der Prognoseabweichung. Bereinigen Sie die Daten dahinter, starten Sie mit einer ersten Version, messen Sie einen Monat lang und gehen Sie dann zum nächsten Ablauf über." },
      { q: "Darf KI unsere Geschäftsdaten sicher ändern?", a: "Nur mit einem Menschen in der Schleife. KI entwirft, schlägt vor und markiert; eine benannte Person gibt alles frei, was Stammdaten ändert, gebucht wird oder Bestände bewegt." },
      { q: "Können Sie KI in unser bestehendes ERP integrieren?", a: "Ja. Wir bauen über die API neben dem ERP auf. So bleibt es die einzige verbindliche Datenquelle, und Modelle lassen sich ersetzen, sobald bessere verfügbar sind." },
      { q: "Bieten Sie Datenannotation auch einzeln an?", a: "Ja. Wir annotieren und bereiten Datensätze für Teams auf, die eigene Modelle trainieren, mit abgestimmten Richtlinien und Qualitätsprüfungen." },
    ],
  },
  "erp-odoo": {
    seoTitle: "ERP-Einführung · Offizieller Odoo-Partner",
    metaDescription:
      "ERP-Einführung für wachsende Unternehmen vom offiziellen Odoo-Partner: Buchhaltung, Mehrwährung, individuelle Module, Schnittstellen und Schulung.",
    h1: "ERP-Einführung, der Ihre Buchhaltung vertraut.",
    lead: "Wir konzipieren, implementieren und betreuen ERP-Systeme für wachsende Unternehmen, mit der buchhalterischen Sorgfalt, die sie regelkonform hält. Als offizieller Odoo-Partner setzen wir Odoo dort ein, wo es passt.",
    answer:
      "MFY Innovatech führt ERP-Systeme für wachsende Unternehmen ein: Prozessanalyse, Kontenplan und Steuern, Mehrwährung, Datenmigration, individuelle Module, Schnittstellen und rollenbezogene Schulung. Wir sind offizieller Odoo-Partner, halten den Umfang vor jeder Konfiguration phasenweise schriftlich fest und bleiben in Phase eins nah am Standard, damit Sie früher live gehen.",
    fit: [
      "Verkauf, Lager und Buchhaltung laufen in getrennten Programmen, und jemand gleicht sie von Hand ab.",
      "Der Monatsabschluss dauert Wochen statt Tage.",
      "Sie haben bereits ein ERP, aber es wurde schlecht eingerichtet und niemand vertraut den Zahlen.",
    ],
    deliverables: [
      { title: "Analyse und Prozessaufnahme", text: "Ihre Prozesse, Systeme und Daten werden vor jeder Konfiguration erfasst, mit schriftlichem Umfang je Phase." },
      { title: "Einrichtung der Buchhaltung", text: "Kontenplan, Steuern und Mehrwährung, eingerichtet von Menschen, die selbst Abschlüsse machen." },
      { title: "Datenmigration", text: "Kunden, Lieferanten, Produkte, offene Posten und Lagerbestände übernommen, bereinigt und abgestimmt." },
      { title: "Individuelle Module und Schnittstellen", text: "Nur dort, wo der Standard nicht passt: Freigaben, Berichte und Anbindung an Banken, E-Commerce und vorhandene Systeme." },
      { title: "Schulung und Go-live-Begleitung", text: "Rollenbezogene Schulung mit Ihren eigenen Daten, ein Umstellungsplan und Begleitung bis zum ersten Monatsabschluss." },
    ],
    faqs: [
      { q: "Sind Sie offizieller Odoo-Partner?", a: "Ja. MFY Innovatech ist offizieller Odoo-Partner, und die meisten unserer ERP-Projekte sind Odoo-Einführungen. Wir empfehlen Odoo, wenn es zu Ihrem Unternehmen passt, und sagen es offen, wenn nicht." },
      { q: "Wie lange dauert eine ERP-Einführung?", a: "Eine klar abgegrenzte erste Phase geht typischerweise nach 8 bis 14 Wochen live. Länger dauert es, wenn Daten unsauber sind, jeder Prozess angepasst wird oder im Unternehmen niemand das Projekt verantwortet." },
      { q: "Können Sie ein schlecht eingeführtes ERP retten?", a: "Oft ist das der beste Ausgangspunkt. Wir prüfen den Bestand, stimmen ab, was bleibt, und korrigieren Konfiguration, Daten und Berichte, bevor Neues hinzukommt." },
      { q: "Unterstützen Sie mehrsprachige Belege und mehrere Währungen?", a: "Ja. Wir richten mehrsprachige Belege, Mehrwährung und die passende Dezimalgenauigkeit ein, bevor die erste Buchung erfasst wird." },
    ],
  },
  "3d": {
    seoTitle: "3D-Produktanimation vom Studio",
    metaDescription:
      "Fotorealistische 3D-Produktanimation, Modellierung und Industrievisualisierung für Markteinführung, Investoren und E-Commerce, komplett aus einer Hand.",
    h1: "3D-Produktanimation, die vor der Auslieferung verkauft.",
    lead: "Fotorealistische Produktfilme, Industrievisualisierung und Hero-Renderings für Markteinführung, Investorenpräsentation und Onlineshop, im eigenen Haus modelliert, beleuchtet und animiert.",
    answer:
      "MFY Innovatech ist ein Studio für 3D-Produktanimation. Wir modellieren, beleuchten und animieren Produkte in Blender und produzieren Launch-Filme, Erkläranimationen, Industrievisualisierungen und E-Commerce-Renderings. Bislang sind neun Produktionen erschienen, von hyperbaren Medizinkammern bis zu Verbraucherverpackungen, und Sie erhalten die nativen Szenendateien, nicht nur die Renderings.",
    fit: [
      "Ihr Produkt wird noch nicht gefertigt oder lässt sich schwer filmen.",
      "Sie möchten zeigen, wie eine Maschine oder ein Medizinprodukt im Inneren funktioniert.",
      "Sie brauchen einheitliche Produktbilder in Studioqualität für Shop und Anzeigen.",
    ],
    deliverables: [
      { title: "Produktanimationen", text: "Launch- und Erklärfilme mit Kamerafahrten, Materialien und Licht, abgestimmt auf das Produkt." },
      { title: "3D-Modellierung", text: "Exakte Modelle auf Basis von CAD-Daten, Zeichnungen oder Referenzfotos." },
      { title: "Industrievisualisierung", text: "Schnitt- und Explosionsdarstellungen, die das Innenleben von Anlagen zeigen." },
      { title: "E-Commerce-Renderings", text: "Hero-Bilder und 360-Grad-Ansichten im einheitlichen Studiolook für jedes Produkt." },
      { title: "Quelldateien", text: "Native 3D-Szenendateien zusammen mit den Renderings, damit spätere Änderungen nicht bei null beginnen." },
    ],
    faqs: [
      { q: "Was brauchen Sie für eine 3D-Animation?", a: "CAD-Daten sind ideal, aber auch Zeichnungen, Referenzfotos oder ein Muster funktionieren. Einstellungen, Stil und Länge stimmen wir in einem kurzen Briefing ab, bevor die Modellierung beginnt." },
      { q: "Können Sie ein Produkt animieren, das es noch nicht gibt?", a: "Ja. Die meisten unserer Filme zeigen Produkte vor oder rund um die Markteinführung, aufgebaut aus Konstruktionsdaten und Designvorlagen." },
      { q: "Erhalten wir die 3D-Dateien?", a: "Ja. Bei der Übergabe erhalten Sie die nativen Szenendateien sowie die gerenderten Videos und Bilder." },
      { q: "Für welche Branchen arbeiten Sie?", a: "Bislang für Medizintechnik, Consumer Health, Schuhe und Verpackungen. Der Ablauf funktioniert für jedes physische Produkt." },
    ],
  },
  "automation-cloud": {
    seoTitle: "Prozessautomatisierung & Schnittstellen",
    metaDescription:
      "Workflow-Automatisierung, individuelle APIs und Cloud-Beratung: Wir verbinden Ihre Systeme und ersetzen Handarbeit, mit Zapier, Make, n8n und AWS.",
    h1: "Automatisierung und Schnittstellen statt Handarbeit.",
    lead: "Wir verbinden die Systeme, die Sie bereits nutzen, automatisieren die Übergaben dazwischen und halten die Cloud-Infrastruktur schlank, sicher und transparent.",
    answer:
      "MFY Innovatech automatisiert Abläufe und integriert Unternehmenssysteme: schnelle Erfolge mit Zapier, Make und n8n, individuelle APIs, wo fertige Konnektoren nicht ausreichen, und Cloud-Beratung für AWS und andere Plattformen. Das Ziel ist ein durchgängiger Datenfluss zwischen Ihren Werkzeugen, einmal erfasst, mit dokumentierten und überwachten Automatisierungen.",
    fit: [
      "Ihr Team tippt täglich dieselben Daten in mehrere Programme ein.",
      "ERP, CRM, Shop und Zahlungssysteme sprechen nicht miteinander.",
      "Cloud-Umgebung oder Cloud-Rechnung sind gewachsen, ohne dass jemand dafür verantwortlich ist.",
    ],
    deliverables: [
      { title: "Workflow-Automatisierung", text: "Automatisierungen mit Zapier, Make und n8n für Freigaben, Benachrichtigungen, Berichte und Übergaben." },
      { title: "Schnittstellen und APIs", text: "Zuverlässige Verbindungen zwischen ERP, CRM, E-Commerce, Banking und eigenen Systemen." },
      { title: "Cloud-Beratung", text: "Prüfung von Architektur, Kosten und Sicherheit sowie Infrastruktur auf AWS und anderen Clouds." },
      { title: "Monitoring und Dokumentation", text: "Jede Automatisierung protokolliert, mit Alarmen versehen und dokumentiert, damit sie auch bei Personalwechsel läuft." },
      { title: "Smart Contracts", text: "Web3 und Smart Contracts, wenn der Anwendungsfall echt ist." },
    ],
    faqs: [
      { q: "Zapier, Make, n8n oder eigener Code: Was ist richtig?", a: "No-Code-Werkzeuge sind der schnellste Weg für einfache Abläufe. Bei wachsenden Mengen, komplexer Logik oder sensiblen Daten ist eine individuelle Schnittstelle günstiger im Betrieb und leichter zu kontrollieren. Wir empfehlen je Ablauf." },
      { q: "Können Sie unser ERP mit dem Onlineshop verbinden?", a: "Ja. Bestellungen, Bestände, Kunden und Rechnungen lassen sich zwischen Shop und ERP synchronisieren, sodass nichts doppelt erfasst wird." },
      { q: "Was passiert, wenn eine Automatisierung ausfällt?", a: "Protokolle und Alarme machen Fehler sofort sichtbar. Jeder Ablauf ist dokumentiert, sodass wir oder Ihr Team ihn schnell beheben können." },
      { q: "Arbeiten Sie mit unserem bisherigen Cloud-Anbieter?", a: "Ja. Wir prüfen Ihre heutige Umgebung und verbessern Kosten, Sicherheit und Monitoring auf der Plattform, die Sie bereits nutzen." },
    ],
  },
  "finance-ops": {
    seoTitle: "Finanzprozesse im ERP",
    metaDescription:
      "Vorbereitende Buchhaltung, Debitoren und Kreditoren, Bankabgleich und Reporting, direkt in Ihrem ERP und vom Team, das es einführt.",
    h1: "Finanzprozesse von Menschen, die Ihr ERP kennen.",
    lead: "Laufende Buchhaltungsprozesse, abgestimmt auf Ihr ERP, von Debitoren und Kreditoren über den Monatsabschluss bis zu den Berichten für die Geschäftsführung.",
    answer:
      "MFY Innovatech betreut Finanzprozesse wachsender Unternehmen: vorbereitende Buchhaltung, Debitoren und Kreditoren, Bankabgleich, Cashflow, Vorbereitung der Lohnabrechnung, interne Kontrollen und Management-Reporting. Da dasselbe Team ERP-Systeme einführt, läuft alles in Ihrem ERP, und der Monat wird mit Daten abgeschlossen, die bereits vorliegen.",
    fit: [
      "Sie brauchen verlässliche Finanzprozesse, ohne ein komplettes internes Team einzustellen.",
      "Ihr Monatsabschluss kommt zu spät, oder die Zahlen gehen nicht auf.",
      "Sie haben ein neues ERP und möchten die Buchhaltung darin von Anfang an richtig führen.",
    ],
    deliverables: [
      { title: "Vorbereitende Buchhaltung", text: "Belege, Eingangs- und Ausgangsrechnungen, korrekt in Ihrem ERP erfasst." },
      { title: "Debitoren und Kreditoren", text: "Rechnungen gestellt und nachverfolgt, Lieferantenzahlungen geplant, Fälligkeiten unter Kontrolle." },
      { title: "Bankabgleich und Cashflow", text: "Bankposten monatlich abgestimmt und Liquidität sichtbar, bevor sie zum Problem wird." },
      { title: "Lohn und interne Kontrollen", text: "Vorbereitung der Lohnabrechnung mit Freigaben und Kontrollen, die einer Prüfung standhalten." },
      { title: "Management-Reporting", text: "Monatliche Auswertungen aus dem ERP, etwa zu GuV und Bilanz, auf deren Grundlage Ihre Führung handeln kann." },
    ],
    faqs: [
      { q: "Arbeiten Sie direkt in unserem ERP?", a: "Ja. Wir arbeiten in Ihrem ERP, sodass Berichte aus denselben Daten entstehen wie das Tagesgeschäft. Muss die Buchhaltungskonfiguration überarbeitet werden, übernehmen wir auch das." },
      { q: "Welche Berichte erhalten wir monatlich?", a: "ERP-Auswertungen zu GuV und Bilanz sowie mit Ihnen abgestimmte Management-Berichte nach jedem Monatsabschluss." },
      { q: "Helfen Sie bei offenen Posten aus früheren Perioden?", a: "Ja. Wir gleichen die Daten im ERP ab und bereiten Korrekturen für Ihren Steuerberater vor." },
      { q: "Ersetzen Sie unseren Steuerberater?", a: "Nein. Wir übernehmen operative, vorbereitende Abläufe und arbeiten mit Ihrem Steuerberater oder Wirtschaftsprüfer zusammen, der für Buchführung, Lohn, gesetzliche Meldungen und Abschlüsse verantwortlich bleibt." },
    ],
  },
  growth: {
    seoTitle: "Digitalmarketing & Markenwachstum",
    metaDescription:
      "Markenpositionierung, integrierte Marketingkampagnen und Social Media mit Content-Strategie dahinter, berichtet in Zahlen statt Adjektiven.",
    h1: "Digitales Wachstum, in Zahlen statt Adjektiven.",
    lead: "Markenpositionierung, integrierte Kampagnen und Social-Media-Betreuung mit Content-Strategie, vom selben Team, das Ihre Website und Ihr Produkt entwickelt.",
    answer:
      "MFY Innovatech bietet Leistungen für digitales Wachstum: Markenpositionierung, integrierte Marketingkampagnen, Social-Media-Betreuung und Content-Strategie. Kampagnen werden an messbaren Zielen ausgerichtet und in Zahlen berichtet. Da dasselbe Team Websites, Apps und 3D-Produktfilme erstellt, entstehen Inhalte und Produkt gemeinsam.",
    fit: [
      "Ihr Produkt ist gut, aber Marke und Botschaft sind unklar.",
      "Ihre Social-Media-Kanäle sind aktiv, bringen aber keine Kunden.",
      "Sie führen ein Produkt ein und brauchen Website, Bildwelt und Kampagne aus einem Guss.",
    ],
    deliverables: [
      { title: "Markenpositionierung", text: "Klare Botschaft, Zielgruppe und Bildsprache, mit denen Sie sich abheben." },
      { title: "Integrierte Kampagnen", text: "Kampagnen über Suche, Social Media und E-Mail, mit Zielen, die vor dem Start feststehen." },
      { title: "Social-Media-Betreuung", text: "Planung, Inhalte und Community-Management auf den Kanälen Ihrer Kunden." },
      { title: "Content-Strategie", text: "Ein Redaktionsplan rund um die Fragen Ihrer Kunden, einschließlich 3D-Produktbildern." },
      { title: "Reporting", text: "Regelmäßige Berichte zu Reichweite, Leads und Umsatz, mit Empfehlungen für den nächsten Schritt." },
    ],
    faqs: [
      { q: "Welche Kanäle betreuen Sie?", a: "Die Kanäle, die Ihre Kunden nutzen, typischerweise Instagram, LinkedIn, Facebook und Meta Ads, festgehalten in einem zu Beginn abgestimmten Kanalplan." },
      { q: "Wie messen Sie den Erfolg?", a: "Wir vereinbaren vor dem Start Ziele wie Leads, Verkäufe oder Anmeldungen und berichten daran gemessen, nicht nur nach Likes." },
      { q: "Erstellen Sie auch Website und Bildmaterial?", a: "Ja. Dasselbe Team erstellt Websites, Apps und 3D-Produktfilme, sodass Kampagnen und Inhalte gemeinsam entstehen." },
      { q: "Arbeiten Sie auch für kleine Unternehmen?", a: "Ja. Wir betreuen Website, Social Media und Marketing gebündelt, für Unternehmerinnen und Unternehmer ebenso wie für größere Teams." },
    ],
  },
};
