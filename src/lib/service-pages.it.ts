import type { ServicePageCopy } from "./service-pages.en";

/* Individual service pages — Italian. Mirrors service-pages.en.ts. */

export const servicePagesIt: Record<string, ServicePageCopy> = {
  "web-saas": {
    seoTitle: "Sviluppo software su misura e SaaS",
    metaDescription:
      "MFY Innovatech progetta e sviluppa web app su misura e piattaforme SaaS: front-end React e Next.js, API tipizzate e infrastrutture che scalano.",
    h1: "Sviluppo software su misura, fatto per reggere carichi reali.",
    lead: "Progettiamo e sviluppiamo web app e piattaforme SaaS multi-tenant, dal primo schema di architettura alla produzione, e poi restiamo a gestirle.",
    answer:
      "MFY Innovatech è una software house che sviluppa web app e piattaforme SaaS su misura per aziende in crescita. Lavoriamo con React, Next.js, Node e Postgres, mettiamo per iscritto perimetro e architettura prima del codice e consegniamo i repository a fine progetto.",
    fit: [
      "Excel e i software pronti all’uso non bastano più: vi serve uno strumento modellato sui vostri processi.",
      "State lanciando un prodotto SaaS e vi serve un’architettura multi-tenant dal primo giorno.",
      "Avete un codice esistente e cercate un team per estenderlo, stabilizzarlo o riscriverlo.",
    ],
    deliverables: [
      { title: "Web app", text: "Strumenti interni, portali e applicazioni per i clienti con accessi per ruolo, sviluppati in React e Next.js." },
      { title: "Piattaforme SaaS", text: "Architettura multi-tenant, abbonamenti e onboarding, pensati per scalare dal primo cliente al millesimo." },
      { title: "API e integrazioni", text: "API tipizzate che collegano il prodotto a gateway di pagamento, ERP, CRM e agli strumenti che già usate." },
      { title: "Siti web ed e-commerce", text: "Siti veloci e negozi online in WordPress, WooCommerce, Kajabi o sviluppati su misura in Next.js." },
      { title: "Infrastruttura e supporto", text: "Hosting, monitoraggio e rilasci configurati perché il software resti veloce e disponibile dopo il lancio." },
    ],
    faqs: [
      { q: "Quanto costa sviluppare un software su misura?", a: "Dipende dal perimetro: ruoli utente, schermate, integrazioni e quanto esiste già. Prima concordiamo per iscritto perimetro e milestone, così sapete esattamente cosa verrà realizzato prima di iniziare." },
      { q: "Quali tecnologie usate?", a: "Soprattutto React e Next.js per il front-end, Node e Postgres per il back-end, e WordPress o WooCommerce quando è più adatto un sito di contenuti. Lo stack è indicato, con le motivazioni, nel documento di perimetro." },
      { q: "Di chi è il codice?", a: "Vostro. Alla consegna ricevete i repository e tutto ciò che serve per far funzionare il software, non solo un login." },
      { q: "Potete prendere in carico un progetto esistente?", a: "Spesso sì. Prima analizziamo il codice, concordiamo cosa tenere e cosa correggere, poi lavoriamo per iterazioni brevi con software funzionante a ogni revisione." },
    ],
  },
  mobile: {
    seoTitle: "Sviluppo app iOS e Android",
    metaDescription:
      "App iOS e Android native e cross-platform in Flutter, React Native, Swift e Kotlin, dalla prima release alla pubblicazione negli store e agli aggiornamenti.",
    h1: "App iOS e Android che risultano native su entrambe le piattaforme.",
    lead: "Progettiamo, sviluppiamo e pubblichiamo app che arrivano su App Store e Google Play senza intoppi e restano manutenibili per anni.",
    answer:
      "MFY Innovatech sviluppa app iOS e Android con Flutter e React Native per un unico codice condiviso, e con Swift e Kotlin dove il codice nativo conta. Seguiamo design, sviluppo, pubblicazione negli store e aggiornamenti; il codice sorgente è vostro.",
    fit: [
      "Vi serve un’app per iOS e Android senza pagare due team.",
      "Clienti, dipendenti o squadre sul campo devono lavorare dallo smartphone.",
      "Avete un’app da rifare, da ampliare o da affidare a un team che la mantenga.",
    ],
    deliverables: [
      { title: "App cross-platform", text: "Un solo codice Flutter o React Native che gira su iOS e Android con aspetto e comportamento nativi." },
      { title: "Funzioni native", text: "Swift e Kotlin per fotocamera, pagamenti, modalità offline, notifiche e tutto ciò che la piattaforma fa meglio." },
      { title: "Backend e pannelli di gestione", text: "API, database e dashboard dietro l’app, per gestire utenti e contenuti in autonomia." },
      { title: "Pubblicazione negli store", text: "Schede App Store e Google Play, invio in revisione e gestione delle release." },
      { title: "Manutenzione e aggiornamenti", text: "Aggiornamenti del sistema operativo, nuove funzioni e monitoraggio dopo il lancio, perché l’app funzioni anche quando gli smartphone cambiano." },
    ],
    faqs: [
      { q: "Flutter, React Native o nativo: cosa scegliere?", a: "Per la maggior parte delle app aziendali, Flutter o React Native coprono entrambe le piattaforme con un solo codice e costi inferiori. Consigliamo Swift o Kotlin quando l’app dipende molto dalle funzioni del dispositivo o dalle prestazioni, e motiviamo la scelta nel documento di perimetro." },
      { q: "Quanto tempo serve per sviluppare un’app?", a: "Dipende da schermate, integrazioni e backend. Dopo l’analisi ricevete le milestone con le date nel documento di perimetro, e a ogni revisione una build funzionante da provare." },
      { q: "Pubblicate voi l’app negli store?", a: "Sì. Prepariamo le schede, inviamo l’app in revisione e gestiamo le release su App Store e Google Play con i vostri account sviluppatore." },
      { q: "Di chi sono l’app e il codice?", a: "Vostri. Alla consegna ricevete i repository e i materiali per gli store, e le app restano nei vostri account sviluppatore." },
    ],
  },
  "ai-data": {
    seoTitle: "Sviluppo AI e soluzioni per i dati",
    metaDescription:
      "Modelli AI, integrazione LLM, annotazione dati e dashboard BI che rispondono a domande di business reali. AI concreta, misurata sui risultati.",
    h1: "AI e dati che rispondono a domande di business reali.",
    lead: "Addestriamo e ottimizziamo modelli sui vostri dati, prepariamo quei dati come si deve e li trasformiamo in dashboard che il team apre davvero.",
    answer:
      "MFY Innovatech realizza soluzioni concrete di AI e dati: modelli su misura e fine-tuning, integrazione di modelli linguistici (LLM), annotazione ed etichettatura dei dati e dashboard di business intelligence. Partiamo da un processo misurabile, manteniamo un’approvazione umana su tutto ciò che modifica i vostri dati e misuriamo i risultati sul numero concordato all’inizio.",
    fit: [
      "Avete dati in ERP, CRM o fogli Excel, ma nessuna visione chiara di ciò che dicono.",
      "Volete l’AI per un compito preciso, come leggere documenti o prevedere la domanda, non come moda.",
      "Vi servono dati di addestramento etichettati con cura per un modello in sviluppo.",
    ],
    deliverables: [
      { title: "Addestramento e fine-tuning", text: "Modelli addestrati o ottimizzati sui vostri dati per classificazione, previsione ed estrazione." },
      { title: "Integrazione LLM", text: "Funzioni basate su modelli linguistici nel vostro software e nell’ERP, con approvazioni e tracciabilità." },
      { title: "Annotazione ed etichettatura", text: "Etichettatura precisa e coerente di testi, immagini e documenti per addestrare e valutare modelli." },
      { title: "Analytics e dashboard BI", text: "Dashboard su un unico dataset pulito, così ogni reparto legge gli stessi numeri." },
      { title: "Acquisizione documenti", text: "Fatture fornitore, ricevute e ordini letti in automatico e proposti in bozza a una persona per il controllo." },
    ],
    faqs: [
      { q: "Da dove dovrebbe partire un’azienda con l’AI?", a: "Da un processo e da un numero, come il tempo per registrare le fatture fornitore o l’errore di previsione. Si puliscono i dati alla base, si rilascia una prima versione, la si misura per un mese e si passa al processo successivo." },
      { q: "È sicuro lasciare che l’AI modifichi i dati aziendali?", a: "Solo con una persona nel processo. L’AI prepara bozze, suggerisce e segnala; una persona designata approva tutto ciò che modifica le anagrafiche, registra in contabilità o movimenta il magazzino." },
      { q: "Potete aggiungere l’AI al nostro ERP?", a: "Sì. Lavoriamo a fianco dell’ERP tramite le sue API, così resta l’unica fonte attendibile e i modelli si possono sostituire quando ne arrivano di migliori." },
      { q: "Offrite anche la sola annotazione dei dati?", a: "Sì. Etichettiamo e prepariamo dataset per team che addestrano i propri modelli, con linee guida concordate e controlli di qualità." },
    ],
  },
  "erp-odoo": {
    seoTitle: "Implementazione ERP · Partner Odoo",
    metaDescription:
      "Implementazione ERP per aziende in crescita con MFY Innovatech, partner ufficiale Odoo: contabilità, multivaluta, moduli su misura, integrazioni, formazione.",
    h1: "Un’implementazione ERP di cui l’amministrazione si fida.",
    lead: "Progettiamo, implementiamo e gestiamo sistemi ERP per aziende in crescita, con il rigore contabile per mantenerli conformi. Come partner ufficiale Odoo, implementiamo Odoo dove è la scelta giusta.",
    answer:
      "MFY Innovatech implementa sistemi ERP per aziende in crescita: mappatura dei processi, piano dei conti e imposte, multivaluta, migrazione dei dati, moduli su misura, integrazioni e formazione per ruolo. Siamo partner ufficiale Odoo, scriviamo un piano per fasi prima di configurare e teniamo la prima fase vicina allo standard, per andare in produzione prima.",
    fit: [
      "Vendite, magazzino e contabilità vivono in strumenti separati e qualcuno li riconcilia a mano.",
      "La chiusura mensile richiede settimane invece di giorni.",
      "Avete già un ERP, ma è stato configurato male e nessuno si fida dei numeri.",
    ],
    deliverables: [
      { title: "Analisi e mappatura dei processi", text: "Processi, sistemi e dati mappati prima di configurare, con un piano scritto e suddiviso in fasi." },
      { title: "Impostazione contabile", text: "Piano dei conti, imposte, e multivaluta, impostati da chi i bilanci li chiude." },
      { title: "Migrazione dei dati", text: "Clienti, fornitori, prodotti, partite aperte e giacenze trasferiti, ripuliti e riconciliati." },
      { title: "Moduli su misura e integrazioni", text: "Solo dove i flussi standard non bastano: approvazioni, report e collegamenti con banche, e-commerce e strumenti esistenti." },
      { title: "Formazione e supporto al go-live", text: "Formazione per ruolo sui vostri dati, un piano di passaggio e supporto fino alla prima chiusura mensile." },
    ],
    faqs: [
      { q: "Siete partner ufficiali Odoo?", a: "Sì. MFY Innovatech è partner ufficiale Odoo e la maggior parte dei nostri progetti ERP è su Odoo. Lo consigliamo dove è adatto alla vostra azienda e diciamo quando non lo è." },
      { q: "Quanto dura un’implementazione ERP?", a: "Una prima fase mirata va in genere in produzione in 8-14 settimane. I tempi si allungano quando i dati sono sporchi, quando ogni processo viene personalizzato o quando in azienda nessuno è responsabile del progetto." },
      { q: "Potete sistemare un ERP implementato male?", a: "Spesso è il miglior punto di partenza. Analizziamo ciò che esiste, concordiamo cosa tenere e correggiamo configurazione, dati e report prima di aggiungere altro." },
      { q: "Gestite documenti in più lingue e più valute?", a: "Sì. Impostiamo documenti in più lingue, la multivaluta e la precisione dei decimali prima di inserire qualsiasi transazione." },
    ],
  },
  "3d": {
    seoTitle: "Studio di animazione 3D di prodotto",
    metaDescription:
      "Animazione 3D di prodotto, modellazione e visualizzazione industriale fotorealistiche per lanci, investitori ed e-commerce, realizzate internamente.",
    h1: "Animazione 3D che vende prima che il prodotto esca.",
    lead: "Filmati di prodotto fotorealistici, visualizzazione industriale e hero render per lanci, presentazioni agli investitori e negozi online, modellati, illuminati e animati internamente.",
    answer:
      "MFY Innovatech è uno studio di animazione 3D di prodotto. Modelliamo, illuminiamo e animiamo prodotti in Blender per realizzare video di lancio, animazioni esplicative, visualizzazioni industriali e render per e-commerce. Finora abbiamo pubblicato nove produzioni, dalle camere iperbariche medicali al packaging, e ricevete i file nativi delle scene, non solo i render.",
    fit: [
      "State lanciando un prodotto non ancora fabbricato o difficile da filmare.",
      "Dovete mostrare come funziona all’interno un macchinario o un dispositivo medico.",
      "Volete immagini di prodotto coerenti e di qualità da studio per negozio e annunci.",
    ],
    deliverables: [
      { title: "Filmati di prodotto", text: "Video di lancio ed esplicativi con movimenti di camera, materiali e luci studiati sul prodotto." },
      { title: "Modellazione 3D", text: "Modelli accurati a partire da file CAD, disegni o foto di riferimento." },
      { title: "Visualizzazione industriale", text: "Spaccati e viste esplose che mostrano come funziona un’apparecchiatura all’interno." },
      { title: "Render per e-commerce", text: "Immagini principali e viste rotanti con lo stesso look da studio per ogni prodotto." },
      { title: "File sorgente", text: "File nativi delle scene 3D consegnati insieme ai render, così le modifiche future non ripartono da zero." },
    ],
    faqs: [
      { q: "Cosa serve per iniziare un’animazione 3D?", a: "L’ideale sono i file CAD, ma vanno bene anche disegni, foto di riferimento o un campione fisico. Concordiamo inquadrature, stile e durata in un breve brief prima della modellazione." },
      { q: "Potete animare un prodotto che non esiste ancora?", a: "Sì. Gran parte dei nostri filmati mostra prodotti prima del lancio o in prossimità, costruiti da file tecnici e riferimenti di design." },
      { q: "Riceviamo i file 3D?", a: "Sì. Alla consegna ricevete i file nativi delle scene, oltre ai video e alle immagini renderizzati." },
      { q: "In quali settori lavorate?", a: "Finora apparecchiature medicali, salute e benessere, calzature e packaging. Lo stesso processo vale per qualsiasi prodotto fisico." },
    ],
  },
  "automation-cloud": {
    seoTitle: "Automazione processi e integrazioni",
    metaDescription:
      "Automazione dei processi, API su misura e consulenza cloud per collegare i sistemi che già usate ed eliminare il lavoro manuale: Zapier, Make, n8n e AWS.",
    h1: "Automazioni e integrazioni che eliminano il lavoro manuale.",
    lead: "Colleghiamo i sistemi che già usate, automatizziamo i passaggi tra l’uno e l’altro e manteniamo l’infrastruttura cloud snella, sicura e monitorata.",
    answer:
      "MFY Innovatech automatizza i processi e integra i sistemi aziendali: risultati rapidi con Zapier, Make e n8n, API su misura dove i connettori pronti non bastano e consulenza cloud su AWS e altre piattaforme. L’obiettivo è un unico flusso di dati tra i vostri strumenti, inserito una sola volta, con ogni automazione documentata e monitorata.",
    fit: [
      "Il team ridigita ogni giorno gli stessi dati in strumenti diversi.",
      "ERP, CRM, negozio online e pagamenti non comunicano tra loro.",
      "Il vostro cloud, o la sua bolletta, è cresciuto senza che nessuno se ne occupasse.",
    ],
    deliverables: [
      { title: "Automazione dei processi", text: "Automazioni Zapier, Make e n8n per approvazioni, notifiche, report e passaggi di consegne." },
      { title: "Integrazioni e API su misura", text: "Collegamenti affidabili tra ERP, CRM, e-commerce, banche e sistemi interni." },
      { title: "Consulenza cloud", text: "Revisioni di architettura, costi e sicurezza, e infrastrutture su AWS e altri cloud." },
      { title: "Monitoraggio e documentazione", text: "Ogni automazione con log, avvisi e documentazione, così continua a funzionare anche quando cambiano le persone." },
      { title: "Smart contract", text: "Web3 e smart contract quando il caso d’uso è reale." },
    ],
    faqs: [
      { q: "Zapier, Make, n8n o codice su misura?", a: "Gli strumenti no-code sono la via più rapida per i flussi semplici. Quando i volumi crescono, la logica si complica o i dati sono sensibili, un’integrazione su misura costa meno da gestire e si controlla meglio. Consigliamo caso per caso." },
      { q: "Potete collegare l’ERP al nostro e-commerce?", a: "Sì. Ordini, giacenze, clienti e fatture si sincronizzano tra negozio ed ERP, senza digitare nulla due volte." },
      { q: "Cosa succede se un’automazione si blocca?", a: "Log e avvisi rendono subito visibili gli errori, e ogni flusso è documentato perché noi o il vostro team possiamo correggerlo in fretta." },
      { q: "Lavorate con il nostro attuale provider cloud?", a: "Sì. Analizziamo ciò che usate oggi e miglioriamo costi, sicurezza e monitoraggio sulla piattaforma che già avete." },
    ],
  },
  "finance-ops": {
    seoTitle: "Finance operations e contabilità",
    metaDescription:
      "Contabilità, clienti e fornitori, riconciliazioni bancarie, paghe e report direzionali mensili, gestiti nel vostro ERP dal team che lo implementa.",
    h1: "Finance operations gestite da chi conosce il vostro ERP.",
    lead: "Gestione contabile continuativa allineata all’ERP, da crediti e debiti alla chiusura mensile e ai report direzionali che ne derivano.",
    answer:
      "MFY Innovatech gestisce le finance operations di aziende in crescita: contabilità, crediti e debiti, riconciliazioni bancarie, flussi di cassa, paghe, controlli interni e, ogni mese, conto economico, stato patrimoniale e reportistica direzionale. Poiché lo stesso team implementa i sistemi ERP, la contabilità vive nel vostro ERP e il mese si chiude con registrazioni che esistono già.",
    fit: [
      "Vi serve una contabilità affidabile senza assumere un intero team interno.",
      "La chiusura mensile è in ritardo o i numeri non quadrano.",
      "Avete un nuovo ERP e volete che la contabilità ci giri bene dal primo giorno.",
    ],
    deliverables: [
      { title: "Contabilità", text: "Registrazioni quotidiane, fatture fornitore e fatture cliente inserite con precisione nel vostro ERP." },
      { title: "Crediti e debiti", text: "Fatture emesse e sollecitate, pagamenti ai fornitori pianificati, scadenzario sotto controllo." },
      { title: "Riconciliazioni e cassa", text: "Movimenti bancari riconciliati ogni mese e flussi di cassa visibili prima che diventino un problema." },
      { title: "Paghe e controlli interni", text: "Paghe elaborate nei tempi, con approvazioni e controlli che reggono a una revisione." },
      { title: "Report direzionali", text: "Conto economico, stato patrimoniale e report MIS mensili su cui la direzione può agire." },
    ],
    faqs: [
      { q: "Lavorate dentro il nostro ERP?", a: "Sì. Teniamo la contabilità nel vostro ERP, così i report nascono dagli stessi dati che genera il resto dell’azienda. Se l’impostazione contabile dell’ERP va rivista, sistemiamo anche quella." },
      { q: "Quali report riceviamo ogni mese?", a: "Conto economico, stato patrimoniale e report direzionali concordati con voi, consegnati dopo ogni chiusura mensile." },
      { q: "Potete recuperare una contabilità arretrata?", a: "Sì. Prima riconciliamo e correggiamo i periodi passati, poi passiamo a una chiusura mensile regolare." },
      { q: "Sostituite il nostro commercialista?", a: "Gestiamo l’operatività quotidiana e lavoriamo a fianco del vostro commercialista o revisore, che resta responsabile degli adempimenti di legge." },
    ],
  },
  growth: {
    seoTitle: "Digital marketing e crescita del brand",
    metaDescription:
      "Posizionamento del brand, campagne marketing integrate e social media con una strategia di contenuti, rendicontati con numeri e non con aggettivi.",
    h1: "Crescita digitale misurata in numeri, non in aggettivi.",
    lead: "Posizionamento del brand, campagne integrate e gestione social con una strategia di contenuti, dallo stesso team che realizza il vostro sito e il vostro prodotto.",
    answer:
      "MFY Innovatech offre servizi di crescita digitale: posizionamento del brand, campagne marketing integrate, gestione dei social media e strategia di contenuti. Le campagne si pianificano su obiettivi misurabili e si rendicontano con i numeri; poiché lo stesso team realizza siti, app e filmati 3D, contenuti e prodotto nascono insieme.",
    fit: [
      "Avete un buon prodotto, ma brand e messaggio non sono chiari.",
      "I vostri social sono attivi ma non portano clienti.",
      "State lanciando un prodotto e sito, immagini e campagna devono lavorare insieme.",
    ],
    deliverables: [
      { title: "Posizionamento del brand", text: "Messaggio, pubblico e direzione visiva chiari, che vi distinguono." },
      { title: "Campagne integrate", text: "Campagne su ricerca, social ed e-mail, con obiettivi concordati prima del lancio." },
      { title: "Gestione social media", text: "Pianificazione, contenuti e community management sui canali usati dai vostri clienti." },
      { title: "Strategia di contenuti", text: "Un piano editoriale costruito su ciò che chiedono i clienti, con visual 3D di prodotto." },
      { title: "Reportistica", text: "Report regolari su copertura, lead e vendite, con indicazioni su cosa cambiare." },
    ],
    faqs: [
      { q: "Quali canali gestite?", a: "Quelli usati dai vostri clienti, in genere Instagram, LinkedIn, Facebook e Meta Ads, definiti in un piano canali concordato all’inizio." },
      { q: "Come misurate i risultati?", a: "Concordiamo obiettivi come lead, vendite o iscrizioni prima del lancio e rendicontiamo su quelli, non solo sui like." },
      { q: "Potete realizzare anche il sito e i visual?", a: "Sì. Lo stesso team realizza siti, app e filmati 3D di prodotto, così campagne e contenuti nascono insieme." },
      { q: "Lavorate con le piccole imprese?", a: "Sì. Gestiamo insieme sito, social e marketing sia per singoli imprenditori sia per team più grandi." },
    ],
  },
};
