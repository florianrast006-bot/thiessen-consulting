import type { Dictionary } from "./types";

const de: Dictionary = {
  meta: {
    siteName: "Thiessen Consulting",
    titleTemplate: "%s — Thiessen Consulting",
    defaultDescription:
      "Technische Beratung für Holztechnik, Werkstattplanung, Produktionsoptimierung und berufliche Qualifizierung. National und international, mit Sitz in Rosenheim.",
  },
  nav: {
    links: [
      { label: "Start", href: "/" },
      { label: "Leistungen", href: "/services" },
      { label: "Projekte", href: "/projects" },
      { label: "Über uns", href: "/about" },
      { label: "Publikationen", href: "/publications" },
      { label: "Kontakt", href: "/contact" },
    ],
    cta: { label: "Projekt besprechen", href: "/contact" },
    langSwitchLabel: "Sprache wechseln",
  },
  footer: {
    tagline:
      "Technische Beratung, Werkstattplanung und berufliche Qualifizierung in Holztechnik und Produktion.",
    servicesTitle: "Leistungen",
    companyTitle: "Unternehmen",
    contactTitle: "Kontakt",
    legalLinks: [
      { label: "Impressum", href: "/imprint" },
      { label: "Datenschutz", href: "/privacy" },
    ],
    rights: "Thiessen Consulting. Alle Rechte vorbehalten.",
  },
  home: {
    hero: {
      eyebrow: "Technische Beratung · Holztechnik · Qualifizierung",
      title: "Technische Beratung für Holztechnik, Produktion und berufliche Qualifizierung.",
      titleAlt: "Von der technischen Planung bis zur praktischen Umsetzung.",
      subtitle:
        "Thiessen Consulting unterstützt Unternehmen, Bildungseinrichtungen und internationale Organisationen bei der Planung von Werkstätten, der Optimierung von Produktionsprozessen und der Entwicklung praxisnaher Qualifizierungsprogramme.",
      ctaPrimary: { label: "Projekt besprechen", href: "/contact" },
      ctaSecondary: { label: "Leistungen ansehen", href: "/services" },
      competencies: ["Werkstattplanung", "Holztechnik", "Qualifizierung", "Produktionsoptimierung"],
      imageAlt: "Maßgefertigtes Funktionsmöbel aus Eiche mit integrierter Technik",
    },
    facts: {
      title: "Hintergrund in Kürze",
      items: [
        { label: "Schreinermeister und technischer Berater" },
        { label: "Internationale Projekterfahrung in Deutschland und Ruanda" },
        { label: "CAD/CAM- und CNC-Kompetenz (IMOS, HOMAG woodWOP)" },
        { label: "Zertifizierter Ausbilder nach AEVO" },
        { label: "Erfahrung in Berufsbildung und Produktionspraxis" },
      ],
    },
    servicesIntro: {
      eyebrow: "Leistungen",
      title: "Sechs Leistungsbereiche, ein Anspruch: Umsetzbarkeit.",
      subtitle:
        "Von der ersten technischen Einschätzung bis zur geschulten Belegschaft vor Ort — jede Leistung ist auf praktische Anwendbarkeit ausgelegt.",
      viewAll: { label: "Alle Leistungen", href: "/services" },
    },
    process: {
      eyebrow: "Arbeitsweise",
      title: "Fünf Schritte von der Analyse zum Transfer.",
      subtitle: "Ein wiederkehrendes Vorgehen, angepasst an Projektumfeld und Rahmenbedingungen.",
      statement:
        "Eine technische Lösung ist erst dann erfolgreich, wenn sie unter realen Bedingungen funktioniert und von den beteiligten Menschen sicher angewendet werden kann.",
      steps: [
        {
          number: "01",
          title: "Analyse",
          description: "Anforderungen, vorhandene Strukturen und Rahmenbedingungen verstehen.",
        },
        {
          number: "02",
          title: "Konzeption",
          description: "Technisch realisierbare und auf das Projektumfeld abgestimmte Lösungen entwickeln.",
        },
        {
          number: "03",
          title: "Planung",
          description: "Abläufe, Ressourcen, Maschinen, Inhalte und Verantwortlichkeiten konkret strukturieren.",
        },
        {
          number: "04",
          title: "Umsetzung",
          description: "Installation, Schulung, Einführung oder technische Begleitung vor Ort.",
        },
        {
          number: "05",
          title: "Transfer",
          description:
            "Wissen dokumentieren und lokale Teams dazu befähigen, die Lösung langfristig selbstständig zu nutzen.",
        },
      ],
    },
    projectsIntro: {
      eyebrow: "Projekte",
      title: "Ausgewählte Projekte",
      subtitle:
        "Einblicke in technische Beratungs-, Trainings- und Aufbauprojekte in Deutschland und Ruanda.",
      viewAll: { label: "Alle Projekte", href: "/projects" },
    },
    aboutTeaser: {
      eyebrow: "Über Thiessen Consulting",
      title: "Meisterhandwerk trifft Ingenieurwissen.",
      body: [
        "Kilian Thiessen verbindet handwerkliche Ausbildung, Meisterqualifikation und ingenieurwissenschaftliches Studium mit internationaler Projekterfahrung.",
        "Seine berufliche Laufbahn begann im klassischen Möbel- und Innenausbau und führte über CAD/CAM, CNC-Fertigung, Arbeitsvorbereitung und Projektleitung bis zur technischen Beratung und beruflichen Qualifizierung.",
      ],
      cta: { label: "Mehr über Thiessen Consulting", href: "/about" },
      imageAlt: "Maßgefertigte Küche mit Eichenarbeitsplatte als Beispiel praktischer Innenausbauarbeit",
    },
    international: {
      eyebrow: "Internationale Zusammenarbeit",
      title: "Technische Expertise im internationalen Kontext",
      body: "Thiessen Consulting unterstützt Projekte, bei denen technische Standards an lokale Produktions-, Ausbildungs- und Marktbedingungen angepasst werden müssen. Der Ansatz verbindet fachliche Anforderungen mit vorhandenen Ressourcen, kulturellen Rahmenbedingungen und langfristigem Wissenstransfer.",
      focusTitle: "Schwerpunkte",
      focusAreas: [
        "Praxisnahe Berufsbildung",
        "Train-the-Trainer-Konzepte",
        "Technische Bedarfsanalysen",
        "Ausstattung von Werkstätten",
        "Entwicklung von Standards",
        "Anpassung von Trainingsinhalten",
        "Zusammenarbeit mit lokalen Partnern",
        "Verständliche technische Dokumentation",
      ],
      regionsTitle: "Bisherige Projektschwerpunkte",
      regions: ["Deutschland", "Ruanda"],
    },
    publicationTeaser: {
      eyebrow: "Publikation",
      title: "Carpentry Workbook — proWOOD Initiative, 2024",
      body: "Ein praxisorientiertes Handbuch, das lokale Arbeitsweisen im Holzhandwerk mit internationalen Standards verbindet.",
      cta: { label: "Publikation ansehen", href: "/publications" },
    },
    contactTeaser: {
      eyebrow: "Kontakt",
      title: "Lassen Sie uns über Ihr Projekt sprechen.",
      body: "Sie planen eine Werkstatt, entwickeln ein Qualifizierungsprogramm oder möchten bestehende Produktionsprozesse verbessern? Beschreiben Sie kurz die Ausgangssituation und die gewünschte Unterstützung.",
      cta: { label: "Kontakt aufnehmen", href: "/contact" },
    },
  },
  services: {
    hero: {
      eyebrow: "Leistungen",
      title: "Technische Beratung mit praktischer Umsetzungskompetenz.",
      subtitle:
        "Jede Leistung verbindet fachliche Planung mit der Erfahrung, Lösungen selbst gebaut, installiert und unterrichtet zu haben.",
    },
    items: [
      {
        slug: "technische-projektberatung",
        title: "Technische Projektberatung",
        summary:
          "Technische Begleitung von Projekten in Holztechnik, Möbelproduktion, Innenausbau und beruflicher Bildung.",
        task:
          "Von der Bestandsaufnahme über die Konzeption bis zur Umsetzung – Unterstützung an den Stellen, an denen technisches Detailwissen über Material, Maschinen und Abläufe gefragt ist.",
        benefit:
          "Ein Ansprechpartner, der technische Anforderungen versteht und in umsetzbare Entscheidungen übersetzt.",
        image: "/images/craft/built-in-cabinetry-1.jpg",
        imageAlt: "Individuell geplante Einbaumöbel als Beispiel technischer Projektumsetzung",
      },
      {
        slug: "werkstatt-infrastrukturplanung",
        title: "Werkstatt- und Infrastrukturplanung",
        summary: "Planung, Einrichtung und Inbetriebnahme von Werkstätten.",
        task:
          "Maschinenaufstellung, Arbeitsabläufe, Absaugung, Energieversorgung, Sicherheitsanforderungen und praktische Nutzbarkeit im Zusammenspiel planen.",
        benefit: "Eine Werkstatt, die vom ersten Tag an sicher und effizient betrieben werden kann.",
        image: "/images/craft/bar-cabinet-1.jpg",
        imageAlt: "Freistehender Bar- und Stauraumschrank als Beispiel geplanter Werkstatt- und Möbelfunktion",
      },
      {
        slug: "produktions-prozessoptimierung",
        title: "Produktions- und Prozessoptimierung",
        summary: "Analyse bestehender Abläufe und Entwicklung effizienterer Produktionsprozesse.",
        task:
          "Materialfluss, Arbeitsvorbereitung, Maschinennutzung, Verantwortlichkeiten und Qualitätssicherung im Bestand betrachten.",
        benefit: "Klarere Abläufe, weniger Reibungsverluste, nachvollziehbare Verantwortlichkeiten.",
        image: "/images/craft/bar-cabinet-room.jpg",
        imageAlt: "Raumsituation mit maßgefertigtem Funktionsmöbel als Beispiel strukturierter Produktionsplanung",
      },
      {
        slug: "training-qualifizierung",
        title: "Training und Qualifizierung",
        summary:
          "Entwicklung und Durchführung praxisnaher Schulungen für Fachkräfte, Ausbilder, Unternehmen und Berufsbildungszentren.",
        task:
          "Mögliche Themen: Maschinenbedienung, Arbeitssicherheit, Möbelbau, CAD, CNC, Oberflächenbearbeitung und Produktionsorganisation.",
        benefit: "Wissen, das im Arbeitsalltag direkt angewendet werden kann.",
        image: "/images/craft/bookcase-oak-beam.jpg",
        imageAlt: "Wohnbereich mit eingebautem Regal als Beispiel praktischer Ausführungsqualität",
      },
      {
        slug: "curricula-technische-standards",
        title: "Curricula und technische Standards",
        summary:
          "Entwicklung von Trainingsmodulen, Curricula, Standard Operating Procedures, Prüfungsformaten und Qualifizierungsrahmen.",
        task:
          "Inhalte technisch fundiert, verständlich und im jeweiligen Umfeld praktisch einsetzbar aufbereiten.",
        benefit: "Dokumentierte Standards, die Qualität auch ohne ständige Vor-Ort-Begleitung sichern.",
        image: "/images/craft/kitchen-counter-detail.jpg",
        imageAlt: "Detail einer Eichenarbeitsplatte als Beispiel dokumentierter Ausführungsstandards",
      },
      {
        slug: "cad-cam-cnc",
        title: "CAD/CAM und CNC",
        summary: "Beratung zu digitalen Planungs- und Fertigungsprozessen.",
        task:
          "Erfahrung mit CAD/CAM (IMOS), SketchUp, CNC-Programmierung und HOMAG woodWOP sowie mit der Verbindung von Konstruktion, Arbeitsvorbereitung und Produktion.",
        benefit: "Durchgängige digitale Prozesse von der Konstruktion bis zur Fertigung.",
        image: "/images/craft/drawer-detail-oak.jpg",
        imageAlt: "Präzise gefertigte Holzverbindung als Beispiel für CNC-genaue Fertigung",
      },
    ],
    ctaBand: {
      title: "Welche Leistung passt zu Ihrem Vorhaben?",
      body: "Beschreiben Sie kurz die Ausgangssituation — die passende Vorgehensweise ergibt sich meist aus dem Gespräch.",
      cta: { label: "Projekt besprechen", href: "/contact" },
    },
  },
  projects: {
    hero: {
      eyebrow: "Projekte",
      title: "Ausgewählte Projekte",
      subtitle:
        "Technische Beratungs-, Trainings- und Aufbauprojekte in Deutschland und Ruanda. Aus Gründen der Vertraulichkeit gegenüber Partnerorganisationen werden die Projekte hier textlich und grafisch statt fotografisch dokumentiert.",
    },
    disclaimer:
      "Projekte vor beziehungsweise im Rahmen der Gründung von Thiessen Consulting wurden von Kilian Thiessen im Auftrag der jeweils genannten Organisationen durchgeführt.",
    backToList: "Zur Projektübersicht",
    detailLabels: {
      situation: "Ausgangssituation",
      task: "Aufgabenstellung",
      contribution: "Beitrag von Thiessen Consulting",
      approach: "Vorgehensweise",
      deliverables: "Umgesetzte Leistungen",
      outcome: "Ergebnis",
      period: "Zeitraum",
      location: "Ort",
      client: "Auftraggeber / Partner",
    },
    items: [
      {
        slug: "qualifizierungsrahmen-ruanda",
        title: "Qualifizierungsrahmen für Schreiner in Ruanda",
        client: "ProQ e.V.",
        location: "Deutschland / Ruanda",
        period: "seit 11/2025 · laufend",
        summary:
          "Technische und methodische Entwicklung eines Qualifizierungsprogramms, das ruandische Schreiner nach internationalen Standards ausbildet.",
        situation:
          "ProQ e.V. baut ein Qualifizierungsprogramm auf, das ruandische Schreiner nach international anerkannten Standards ausbildet und dabei technische Anforderungen mit lokalen Rahmenbedingungen verbindet.",
        task:
          "Technisches und methodisches Fundament für den Programmstart schaffen: Trainingsinhalte, technische Anforderungen und Qualitätsmaßstäbe aufeinander abstimmen.",
        contribution:
          "Als Technical Coordinator koordiniert Kilian Thiessen den technischen und methodischen Aufbau des Programms für ProQ e.V.",
        approach:
          "Strukturierung des Programms für den Start: Sequenzierung der Module, Definition der Werkstattanforderungen sowie des praktischen und theoretischen Prüfungsformats. Entwicklung und Durchführung der Eignungstests für Bewerbende sowie Verantwortung für den gesamten Auswahlprozess.",
        deliverables: [
          "Abstimmung von Trainingsinhalten, technischen Anforderungen und Qualitätsmaßstäben",
          "Modulsequenzierung und Werkstattanforderungen für den Programmstart",
          "Praktisches und theoretisches Prüfungsformat",
          "Eignungstests und vollständiger Auswahlprozess für Programmteilnehmende",
        ],
        outcome:
          "Laufendes Projekt. Grundlage für den strukturierten Start des Qualifizierungsprogramms geschaffen.",
        note: "Laufendes Projekt.",
        tags: ["Qualifizierung", "Curriculumentwicklung", "Internationale Zusammenarbeit"],
        coverImage: { src: "pattern:coordinates-rwanda", alt: "Technische Grafik: Qualifizierungsrahmen Ruanda" },
      },
      {
        slug: "technische-trainings-holzsektor",
        title: "Technische Trainings und Beratung für Unternehmen im Holzsektor",
        client: "Icon Institut / IAF / GIZ SD4T",
        location: "Kigali, Ruanda",
        period: "08/2023 und 08–09/2025",
        summary:
          "Konzeption und Durchführung von Workshops zu Maschinen, Arbeitssicherheit und Oberflächenbearbeitung sowie Beratung produzierender KMU.",
        situation:
          "Kleine und mittlere Unternehmen im Holzsektor in Kigali benötigten praxisnahe technische Weiterbildung sowie Beratung zu Produktionsabläufen, CAD-Nutzung und CNC-Programmierung.",
        task:
          "Technische Trainingsworkshops für Unternehmerinnen und Unternehmer aus dem Holzsektor konzipieren und durchführen sowie ausgewählte Betriebe zu Produktionsprozessen beraten.",
        contribution:
          "Kilian Thiessen entwickelte und leitete die Trainingsworkshops und beriet Betriebe im NIRDA Incubator zu CNC-Programmierung, CAD und Werkstattplanung.",
        approach:
          "Schulungsinhalte zu Maschinen, Werkzeugnutzung, Arbeitssicherheit und anspruchsvoller Oberflächenbearbeitung entwickelt. Vier Standard Operating Procedures entwickelt und im Praxiseinsatz getestet. Design-zu-Produktions-Workflows in ausgewählten KMU untersucht (unter anderem SketchUp-CAD und Möbelbau) und konkrete Effizienzempfehlungen erarbeitet.",
        deliverables: [
          "Technische Trainingsworkshops zu Maschinen, Werkzeugen, Arbeitssicherheit und Oberflächenbearbeitung",
          "Vier praxiserprobte Standard Operating Procedures (SOPs)",
          "Analyse von Design-zu-Produktions-Workflows in ausgewählten Betrieben",
          "Konkrete Effizienzempfehlungen für die beteiligten KMU",
        ],
        outcome:
          "Praxiserprobte SOPs und dokumentierte Effizienzempfehlungen als Grundlage für die beteiligten Betriebe.",
        tags: ["Training", "SME-Beratung", "Standards"],
        coverImage: { src: "pattern:coordinates-kigali", alt: "Technische Grafik: Trainings Kigali" },
      },
      {
        slug: "werkstattaufbau-rubengera",
        title: "Aufbau und Inbetriebnahme einer Holzwerkstatt",
        client: "ProQ e.V.",
        location: "Rubengera, Ruanda",
        period: "07–08/2025",
        summary: "Planung, Installation und Inbetriebnahme einer Werkstatt mit industrieller Maschinenausstattung.",
        situation:
          "Für ein Qualifizierungsprogramm vor Ort musste eine funktionsfähige Werkstatt mit industrieller Maschinenausstattung aufgebaut werden.",
        task:
          "Werkstatt planen, Maschinen installieren und die Anlage sicher in Betrieb nehmen, einschließlich Absaugung und Elektroinstallation.",
        contribution:
          "Kilian Thiessen verantwortete Planung, Installation und Inbetriebnahme der Werkstatt vor Ort.",
        approach:
          "Koordination der Absaugführung sowie sämtlicher Elektroarbeiten, um sichere Stromverteilung und Maschinenanschluss sicherzustellen. Abstimmung der Maschinenaufstellung auf Arbeitsabläufe und Sicherheitsanforderungen.",
        deliverables: [
          "Planung und Aufstellung der Werkstattmaschinen",
          "Koordination der Absaugführung",
          "Elektroinstallation für Maschinenanschluss und sichere Stromverteilung",
          "Inbetriebnahme der Werkstatt",
        ],
        outcome: "Funktionsfähige, sicher betreibbare Werkstatt als Grundlage für die nachfolgenden Trainingsmaßnahmen.",
        tags: ["Werkstattplanung", "Infrastruktur", "Inbetriebnahme"],
        coverImage: { src: "pattern:coordinates-rubengera", alt: "Technische Grafik: Werkstattaufbau Rubengera" },
      },
      {
        slug: "cad-training-iaf",
        title: "CAD-, Möbelbau- und Innenausbautraining am IAF",
        client: "Icon Institut / IAF / GIZ SD4T",
        location: "Kigali, Ruanda",
        period: "02–03/2025",
        summary: "Entwicklung und Durchführung eines 15-tägigen Workshops zu Möbelbau, CAD und Innenraumgestaltung.",
        situation:
          "Am IAF (Kigali) bestand Bedarf an praxisnaher Vermittlung von CAD-gestütztem Möbelbau und Innenraumgestaltung.",
        task: "Einen mehrwöchigen Workshop zu Möbelbau, CAD und Innenraumgestaltung mit SketchUp entwickeln und durchführen.",
        contribution: "Kilian Thiessen entwickelte und leitete den 15-tägigen Workshop am IAF.",
        approach:
          "Verbindung von Entwurfsmethodik, CAD-Anwendung in SketchUp und praktischen Grundlagen des Möbelbaus und der Innenraumgestaltung in einem zusammenhängenden Kursformat.",
        deliverables: [
          "15-tägiges Workshop-Curriculum zu Möbelbau, CAD und Innenraumgestaltung",
          "Praktische CAD-Übungen mit SketchUp",
          "Durchführung des Workshops am IAF",
        ],
        outcome: "Vermitteltes Methoden- und Softwarewissen für die Teilnehmenden des IAF.",
        tags: ["CAD", "Training", "Möbelbau"],
        coverImage: { src: "pattern:coordinates-kigali-2", alt: "Technische Grafik: CAD-Training IAF" },
      },
      {
        slug: "cnc-qualifizierung-rubengera",
        title: "CNC-Qualifizierung und Werkstattberatung",
        client: "Internationaler Bund e.V. / proWOOD",
        location: "Rubengera, Ruanda",
        period: "08–09/2024",
        summary: "CNC-Kurs für Ausbilder und Produktionsmitarbeiter sowie Beratung zur technischen Werkstattausstattung.",
        situation:
          "Am Rubengera Technical Campus sollte CNC-Kompetenz aufgebaut und die technische Ausstattung der Ausbildungswerkstatt weiterentwickelt werden.",
        task: "CNC-Kurs für Ausbilder und Produktionsmitarbeiter durchführen und zur Werkstattausstattung beraten.",
        contribution:
          "Kilian Thiessen führte den 2,5-tägigen CNC-Kurs durch und beriet zur Ausstattung der Ausbildungswerkstatt am Rubengera Technical Campus.",
        approach:
          "Vermittlung von CNC-Grundlagen und -Programmierung für Ausbilder und Produktionspersonal, ergänzt durch eine technische Einschätzung zur sinnvollen Ausstattung der Werkstatt.",
        deliverables: [
          "2,5-tägiger CNC-Kurs für Ausbilder und Produktionsmitarbeiter",
          "Beratung zur technischen Ausstattung der Ausbildungswerkstatt",
        ],
        outcome:
          "Geschultes Personal am Rubengera Technical Campus sowie dokumentierte Ausstattungsempfehlungen.",
        note: "Projekt von Kilian Thiessen vor beziehungsweise im Rahmen der Gründung von Thiessen Consulting.",
        tags: ["CNC", "Training", "Werkstattausstattung"],
        coverImage: { src: "pattern:coordinates-rubengera-2", alt: "Technische Grafik: CNC-Qualifizierung Rubengera" },
      },
      {
        slug: "curriculum-partnerafrika",
        title: "Curriculumentwicklung und Carpentry Workbook — proWOOD PartnerAfrika",
        client: "Internationaler Bund e.V. / proWOOD (PartnerAfrika)",
        location: "Berlin, Deutschland / Rubengera, Ruanda",
        period: "02–09/2024",
        summary:
          "Entwicklung von fünf Curriculummodulen sowie Koordination der Inhalte des Hybrid Carpentry Workbook.",
        situation:
          "Im Rahmen des proWOOD-PartnerAfrika-Projekts bestand Bedarf an strukturierten Trainingsmodulen, die deutsche und ruandische Qualifikationsstandards zusammenführen.",
        task:
          "Curriculummodule zu zentralen handwerklichen Themen entwickeln und deutsche gegen ruandische Standards (RTQF L3–L5) benchmarken.",
        contribution:
          "Kilian Thiessen verfasste fünf Curriculummodule und koordinierte anschließend die inhaltliche Gestaltung und Überarbeitung des Hybrid Carpentry Workbook.",
        approach:
          "Vergleich deutscher und ruandischer (RTQF L3–L5) Trainingsstandards zur Identifikation von Qualifikationslücken. Entwicklung von Moduleinheiten, die diese Lücken gezielt schließen. Koordination der Inhaltsgestaltung und Überarbeitung des Hybrid Carpentry Workbook für die Holztechnik-Ausbildung.",
        deliverables: [
          "Fünf Curriculummodule: Klebstoffe, Oberflächen, Beschichtungen, Montage, Instandhaltung",
          "Benchmark-Analyse deutscher und ruandischer (RTQF L3–L5) Trainingsstandards",
          "Koordination von Inhalt und Überarbeitung des Hybrid Carpentry Workbook",
        ],
        outcome:
          "Fünf einsatzbereite Trainingsmodule und ein überarbeitetes Hybrid Carpentry Workbook als Trainingsgrundlage.",
        tags: ["Curriculumentwicklung", "Standards", "Publikation"],
        coverImage: { src: "pattern:coordinates-berlin", alt: "Technische Grafik: Curriculumentwicklung PartnerAfrika" },
      },
    ],
    ctaBand: {
      title: "Ein ähnliches Vorhaben in Planung?",
      body: "Ob Werkstattaufbau, Trainingsprogramm oder Curriculumentwicklung — sprechen Sie die Ausgangslage kurz an.",
      cta: { label: "Projekt besprechen", href: "/contact" },
    },
  },
  about: {
    hero: {
      eyebrow: "Über Thiessen Consulting",
      title: "Kilian Thiessen",
      subtitle: "Schreinermeister · Interior Engineer (B.Eng., in Ausbildung) · Technischer Berater",
    },
    intro: [
      "Kilian Thiessen verbindet handwerkliche Ausbildung, Meisterqualifikation und ingenieurwissenschaftliches Studium mit internationaler Projekterfahrung. Seine berufliche Laufbahn begann im klassischen Möbel- und Innenausbau und führte über CAD/CAM, CNC-Fertigung, Arbeitsvorbereitung und Projektleitung bis zur technischen Beratung und beruflichen Qualifizierung.",
      "In internationalen Projekten unterstützt er Unternehmen, Berufsbildungszentren und Organisationen dabei, technische Anforderungen in funktionierende Werkstatt-, Produktions- und Trainingskonzepte zu übertragen. Dabei liegt der Fokus nicht auf theoretischen Standardlösungen, sondern auf Konzepten, die zu den vorhandenen Ressourcen, den lokalen Bedingungen und den Fähigkeiten der beteiligten Teams passen.",
    ],
    timelineTitle: "Werdegang",
    timeline: [
      { period: "2016–2019", title: "Ausbildung zum Schreiner", place: "Max-Bill-Schule, Berlin" },
      {
        period: "2016–2020",
        title: "Apprentice, später Cabinet Maker bei LIGAS Woodworking and Design",
        place: "Berlin",
      },
      {
        period: "2019–2021",
        title: "Schreinermeister mit Ausbildereignung (AEVO)",
        place: "Meisterschule für das Schreinerhandwerk, Berlin",
      },
      {
        period: "2020–2021",
        title: "Abteilungs- und Projektleitung bei LIGAS Woodworking and Design",
        place: "Berlin",
      },
      {
        period: "seit 2021",
        title: "Studium Innenausbau (B.Eng.), parallel Werkstudent bei LIGAS bis 2025",
        place: "TH Rosenheim / Berlin",
      },
      {
        period: "seit 2023",
        title: "Internationale Kurzzeiteinsätze: Beratung, Training und Curriculumentwicklung",
        place: "Kigali & Rubengera, Ruanda",
      },
      {
        period: "seit 11/2025",
        title: "Technical Coordinator, ProQ e.V. — Gründung Thiessen Consulting",
        place: "Deutschland / Ruanda",
      },
    ],
    craftTitle: "Handwerkliche Grundlage",
    craftSubtitle:
      "Ausgewählte Beispiele handwerklicher Möbel- und Innenausbauarbeiten aus der Zeit als Schreiner und Projektleiter — die praktische Basis, auf der die technische Beratung aufbaut.",
    craftImages: [
      { src: "/images/craft/live-edge-coffee-table.jpg", alt: "Couchtisch mit Baumkante und sichtbarer Jahresringstruktur", caption: "Massivholzmöbel mit Baumkante" },
      { src: "/images/craft/built-in-cabinetry-1.jpg", alt: "Maßgefertigte Einbauschränke unter historischem Gewölbe", caption: "Individueller Innenausbau" },
      { src: "/images/craft/bathroom-vanity-workbench.jpg", alt: "Zum Waschtisch umgebaute historische Hobelbank", caption: "Umnutzung historischer Werkstücke" },
      { src: "/images/craft/drawer-detail-oak.jpg", alt: "Präzise Schubladenführung in Eiche", caption: "Präzisionsverbindungen in Massivholz" },
      { src: "/images/craft/oak-sideboard-espresso.jpg", alt: "Freistehendes Funktionsmöbel aus Eiche", caption: "Funktionsmöbel nach Maß" },
      { src: "/images/craft/kitchen-cooktop-detail.jpg", alt: "Eingelassenes Kochfeld in massiver Eichenarbeitsplatte", caption: "Integration von Technik in Massivholz" },
      { src: "/images/craft/white-kitchen-2.jpg", alt: "Helle Einbauküche mit langer Arbeitsplatte und offenen Wandborden", caption: "Küchen- und Innenausbau" },
      { src: "/images/craft/bookcase-oak-beam.jpg", alt: "Wohnbereich mit eingebautem Regal und Holzbalken", caption: "Regaleinbau im Wohnraum" },
      { src: "/images/craft/bar-cabinet-1.jpg", alt: "Freistehender Bar- und Stauraumschrank aus Holz", caption: "Bar- und Stauraummöbel" },
      { src: "/images/craft/bar-cabinet-room.jpg", alt: "Raumansicht mit Bar- und Stauraummöbel", caption: "Möbel im Raumkontext" },
      { src: "/images/craft/fridge-drawer-bottles.jpg", alt: "Ausgezogener Kühlschubkasten mit Flaschen in einem Einbaumöbel", caption: "Technikintegrierte Möbel" },
      { src: "/images/craft/wall-niche-shelf.jpg", alt: "Kleine Wandnische mit Holzablage und gerahmtem Bild", caption: "Detailarbeit im Innenausbau" },
    ],
    qualificationsTitle: "Kernkompetenzen",
    qualifications: [
      "Konzeption und Durchführung praxisnaher Trainings für Industrie und Berufsbildung",
      "Technische Beratung für Werkstatt- und Produktionsinfrastruktur",
      "Projektmanagement und Teamführung in Holzverarbeitung und Möbelbau",
      "CAD/CAM-Planung (IMOS) und CNC-Programmierung (HOMAG woodWOP)",
      "Produktions- und Ablaufmanagement",
      "Zertifizierter Ausbilder (AEVO) mit Schwerpunkt Arbeitssicherheit",
    ],
    languagesTitle: "Sprachen",
    languages: [
      { name: "Deutsch", level: "Muttersprache" },
      { name: "Englisch", level: "Fließend (C1)" },
      { name: "Französisch", level: "Grundkenntnisse (A2)" },
    ],
  },
  publications: {
    hero: {
      eyebrow: "Publikation",
      title: "Carpentry Workbook",
      subtitle: "proWOOD Initiative, 2024",
    },
    workbook: {
      title: "Carpentry Workbook",
      publisher: "proWOOD Initiative",
      year: "2024",
      description:
        "Ein praxisorientiertes Handbuch, das lokale Arbeitsweisen im Holzhandwerk mit internationalen Standards verbindet. Das Workbook wurde für physische und digitale Nutzung entwickelt und berücksichtigt offene Zugänglichkeit, Tutorials, Offline-Nutzung und die Orientierung an Berufsbildungsstandards.",
      features: [
        "Physisches und digitales Format",
        "Offener Zugang und Tutorials",
        "Offline-nutzbar",
        "Orientierung an TVET-Berufsbildungsstandards",
      ],
      note:
        "Kilian Thiessen koordinierte im Rahmen des proWOOD-PartnerAfrika-Projekts die inhaltliche Gestaltung und Überarbeitung des Workbooks. Eine öffentliche Ansicht oder ein Download ist an dieser Stelle derzeit nicht hinterlegt — bei Interesse an weiteren Informationen nehmen Sie gerne Kontakt auf.",
    },
  },
  contact: {
    hero: {
      eyebrow: "Kontakt",
      title: "Lassen Sie uns über Ihr Projekt sprechen.",
      subtitle:
        "Sie planen eine Werkstatt, entwickeln ein Qualifizierungsprogramm oder möchten bestehende Produktionsprozesse verbessern? Beschreiben Sie kurz die Ausgangssituation und die gewünschte Unterstützung.",
    },
    details: {
      emailLabel: "E-Mail",
      email: "Kilian.thiessen@gmail.com",
      locationLabel: "Standort",
      location: "Rosenheim, Deutschland",
      areaLabel: "Einsatzgebiet",
      area: "Deutschland und internationale Projekte",
    },
    form: {
      name: { label: "Name", placeholder: "Vor- und Nachname" },
      organization: { label: "Organisation", placeholder: "Unternehmen, Bildungseinrichtung oder Organisation" },
      email: { label: "E-Mail", placeholder: "name@organisation.de" },
      projectType: { label: "Projekttyp" },
      projectTypeOptions: [
        "Werkstattplanung",
        "Produktionsoptimierung",
        "Training / Qualifizierung",
        "Curriculum- und Standardentwicklung",
        "CAD/CAM- und CNC-Beratung",
        "Sonstiges",
      ],
      projectLocation: { label: "Projektort", placeholder: "Stadt, Land" },
      timeline: { label: "Gewünschter Zeitraum", placeholder: "z. B. Q1 2027" },
      message: { label: "Nachricht", placeholder: "Kurze Beschreibung der Ausgangssituation und des Anliegens" },
      privacy:
        "Ich habe die Datenschutzerklärung gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung meiner Anfrage einverstanden.",
      submit: "Nachricht senden",
      success: "Vielen Dank. Ihre Nachricht wurde übermittelt — eine Rückmeldung erfolgt zeitnah.",
      fallback: "Ihr E-Mail-Programm wurde geöffnet. Bitte senden Sie die vorbereitete Nachricht dort ab.",
      error: "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie direkt eine E-Mail.",
    },
  },
  legal: {
    imprint: { title: "Impressum" },
    privacy: { title: "Datenschutzerklärung" },
  },
  notFound: {
    title: "Seite nicht gefunden",
    body: "Die aufgerufene Seite existiert nicht oder wurde verschoben.",
    cta: { label: "Zur Startseite", href: "/" },
  },
};

export default de;
