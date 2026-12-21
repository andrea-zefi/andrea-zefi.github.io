/**
 * Bilingual data store (EN / IT) for Andrea Zefi's portfolio.
 *
 * Structured like JSON inside a JS file so it works cleanly on GitHub Pages,
 * local dev servers, and even when opening index.html directly via file://.
 */
window.PORTFOLIO_DATA = {
  meta: {
    name: "Andrea Zefi",
    githubUrl: "https://github.com/andrea-zefi",
    school: 'I.I.S. "G. Vallauri" Fossano',
    // Optional: add your public contact email here if you want to display it.
    email: ""
  },

  i18n: {
    en: {
      page: {
        title: "Andrea Zefi — IT Student & Developer",
        description:
          "Andrea Zefi — 4th-year Computer Science student at I.I.S. G. Vallauri Fossano. Portfolio showcasing skills in C, C#, Python, HTML, CSS, JavaScript, JSON, and Bash."
      },
      a11y: {
        skipToContent: "Skip to content",
        primaryNav: "Primary navigation",
        langSwitch: "Language selector",
        themeToggle: "Toggle color theme",
        menuToggle: "Toggle navigation menu",
        skillFilters: "Filter skills by category"
      },
      nav: {
        about: "About",
        skills: "Skills",
        projects: "Projects",
        education: "Education",
        contact: "Contact"
      },
      hero: {
        status: "4th-Year CS Student · I.I.S. G. Vallauri",
        greeting: "Hi, I'm",
        subtitle:
          "IT student in Fossano, Italy, focused on computer science fundamentals, clean software engineering, and modern web development.",
        ctaProjects: "View Projects",
        ctaContact: "Get in Touch",
        stackLabel: "Stack:"
      },
      terminal: {
        hint: "Run:",
        role: "4th-year Computer Science Student",
        location: "Fossano (CN), Italy",
        focus: "Systems, software & web development",
        schoolTrack: "Computer Science (Informatica)",
        year: "4th Year (ongoing)",
        cleared: "Terminal cleared. Pick a command below."
      },
      about: {
        title: "About Me",
        subtitle: "A quick overview of who I am and what I enjoy building.",
        p1: 'I\'m Andrea Zefi, a 4th-year Computer Science student at I.I.S. "G. Vallauri" in Fossano (Piedmont, Italy). I enjoy understanding how software works from the ground up — from low-level logic in C to structured applications in C# and Python, all the way to clean interfaces built with HTML, CSS, and JavaScript.',
        p2: "Alongside programming, I regularly work with JSON for structured data and Bash scripts to automate tasks and stay efficient on the command line. This portfolio is a living front end that will grow alongside my school and personal projects.",
        factSchoolLabel: "School",
        factYearLabel: "Year & Track",
        factYearValue: "4th Year · CS",
        factYearSub: "Computer Science",
        factLangsLabel: "Spoken Languages",
        factLangsValue: "Italian · English",
        factLangsSub: "Bilingual site",
        factCodeLabel: "Technologies",
        factCodeSub: "Languages & formats"
      },
      skills: {
        title: "Skills & Languages",
        subtitle: "Languages, markup, data formats, and scripting tools I work with.",
        filterAll: "All",
        filterSystems: "Systems & Software",
        filterWeb: "Web",
        filterData: "Data & Scripting",
        catSystems: "Systems",
        catWeb: "Web",
        catData: "Data / CLI"
      },
      projects: {
        title: "Projects",
        subtitle: "Selected slots ready for upcoming school and personal repositories.",
        viewGithub: "View all on GitHub",
        statusTemplate: "Template",
        statusLive: "Live",
        slotLabel: "Slot",
        repoLink: "GitHub profile",
        note: "These cards are starter templates structured around my stack. Update the projects array in js/data.js as new repositories are published on GitHub."
      },
      education: {
        title: "Education",
        subtitle: "Academic path and core computer science studies.",
        date: "Current · 4th Year",
        badge: "In Progress",
        track: "High School Diploma Track · Computer Science & Telecommunications (Informatica)",
        desc: "Studying programming fundamentals, algorithms, object-oriented software development, web front-end technologies, structured data representation, and command-line workflows."
      },
      contact: {
        title: "Contact",
        subtitle: "Want to talk about a project, study together, or just say hello?",
        lead: "I'm always glad to connect with fellow students, developers, and anyone interested in technology.",
        locationLabel: "Location",
        locationValue: "Fossano (CN), Italy",
        schoolLabel: "School",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email",
        emailPlaceholder: "you@example.com",
        messageLabel: "Message",
        messagePlaceholder: "Write your message here...",
        sendBtn: "Send Message",
        demoHint: "Front-end preview — no backend connected yet.",
        errRequired: "Please fill in your name, email, and message.",
        errEmail: "Please enter a valid email address.",
        successDemo: "Thanks, {name}! Form validation passed (demo mode — connect a backend or form service to deliver emails)."
      },
      footer: {
        builtWith: "Built with HTML, CSS, JS & JSON",
        backToTop: "Back to top ↑"
      }
    },

    it: {
      page: {
        title: "Andrea Zefi — Studente di Informatica & Developer",
        description:
          "Andrea Zefi — Studente del 4° anno di Informatica presso l'I.I.S. G. Vallauri di Fossano. Portfolio con competenze in C, C#, Python, HTML, CSS, JavaScript, JSON e Bash."
      },
      a11y: {
        skipToContent: "Vai al contenuto",
        primaryNav: "Navigazione principale",
        langSwitch: "Selettore lingua",
        themeToggle: "Cambia tema colore",
        menuToggle: "Apri o chiudi il menu",
        skillFilters: "Filtra competenze per categoria"
      },
      nav: {
        about: "Chi sono",
        skills: "Competenze",
        projects: "Progetti",
        education: "Percorso",
        contact: "Contatti"
      },
      hero: {
        status: "4ª Superiore Informatica · I.I.S. G. Vallauri",
        greeting: "Ciao, sono",
        subtitle:
          "Studente di Informatica a Fossano, appassionato di basi dell'informatica, sviluppo software pulito e web design moderno.",
        ctaProjects: "Vedi Progetti",
        ctaContact: "Contattami",
        stackLabel: "Stack:"
      },
      terminal: {
        hint: "Esegui:",
        role: "Studente di Informatica (4° anno)",
        location: "Fossano (CN), Italia",
        focus: "Sistemi, software e sviluppo web",
        schoolTrack: "Indirizzo Informatica",
        year: "4° Anno (in corso)",
        cleared: "Terminale pulito. Scegli un comando qui sotto."
      },
      about: {
        title: "Chi sono",
        subtitle: "Una breve panoramica su chi sono e su cosa mi piace costruire.",
        p1: 'Sono Andrea Zefi, studente del 4° anno di Informatica all\'I.I.S. "G. Vallauri" di Fossano (CN). Mi piace capire come funziona il software dalle basi — dalla logica a basso livello in C alle applicazioni strutturate in C# e Python, fino ad interfacce curate in HTML, CSS e JavaScript.',
        p2: "Oltre alla programmazione, utilizzo JSON per gestire dati strutturati e script Bash per automatizzare attività e lavorare in modo rapido da terminale. Questo portfolio è un front-end in evoluzione che crescerà insieme ai miei progetti scolastici e personali.",
        factSchoolLabel: "Scuola",
        factYearLabel: "Anno e Indirizzo",
        factYearValue: "4ª · Informatica",
        factYearSub: "Istituto Tecnico Tecnologico",
        factLangsLabel: "Lingue Parlate",
        factLangsValue: "Italiano · Inglese",
        factLangsSub: "Sito bilingue",
        factCodeLabel: "Tecnologie",
        factCodeSub: "Linguaggi e formati"
      },
      skills: {
        title: "Competenze e Linguaggi",
        subtitle: "Linguaggi di programmazione, markup, formati dati e strumenti di scripting che conosco.",
        filterAll: "Tutti",
        filterSystems: "Sistemi & Software",
        filterWeb: "Web",
        filterData: "Dati & Scripting",
        catSystems: "Sistemi",
        catWeb: "Web",
        catData: "Dati / CLI"
      },
      projects: {
        title: "Progetti",
        subtitle: "Spazi predisposti per accogliere i miei prossimi repository scolastici e personali.",
        viewGithub: "Vedi tutto su GitHub",
        statusTemplate: "Template",
        statusLive: "Online",
        slotLabel: "Slot",
        repoLink: "Profilo GitHub",
        note: "Queste schede sono template iniziali pensati sul mio stack. Aggiorna l'array projects in js/data.js man mano che pubblichi nuovi repository su GitHub."
      },
      education: {
        title: "Percorso di Studi",
        subtitle: "Formazione scolastica e materie principali in ambito informatico.",
        date: "Attuale · 4° Anno",
        badge: "In Corso",
        track: "Diploma di Istruzione Tecnica · Informatica e Telecomunicazioni (Indirizzo Informatica)",
        desc: "Studio dei fondamenti di programmazione, algoritmi, programmazione orientata agli oggetti, tecnologie web front-end, rappresentazione strutturata dei dati e workflow da riga di comando."
      },
      contact: {
        title: "Contatti",
        subtitle: "Vuoi confrontarti su un progetto, collaborare o semplicemente salutarmi?",
        lead: "Sono sempre felice di connettermi con altri studenti, sviluppatori e appassionati di tecnologia.",
        locationLabel: "Posizione",
        locationValue: "Fossano (CN), Italia",
        schoolLabel: "Scuola",
        nameLabel: "Nome",
        namePlaceholder: "Il tuo nome",
        emailLabel: "Email",
        emailPlaceholder: "nome@esempio.it",
        messageLabel: "Messaggio",
        messagePlaceholder: "Scrivi qui il tuo messaggio...",
        sendBtn: "Invia Messaggio",
        demoHint: "Anteprima front-end — nessun backend collegato.",
        errRequired: "Compila nome, email e messaggio.",
        errEmail: "Inserisci un indirizzo email valido.",
        successDemo: "Grazie, {name}! La validazione del modulo è andata a buon fine (modalità demo — collega un backend o un servizio form per inviare email reali)."
      },
      footer: {
        builtWith: "Realizzato con HTML, CSS, JS e JSON",
        backToTop: "Torna su ↑"
      }
    }
  },

  skills: [
    {
      id: "c",
      name: "C",
      symbol: "C",
      category: "systems",
      color: "#60A5FA",
      topics: ["Pointers", "Memory", "Algorithms"],
      desc: {
        en: "Procedural programming, low-level logic, memory concepts, and core algorithmic problem solving.",
        it: "Programmazione procedurale, logica a basso livello, gestione della memoria e risoluzione di problemi algoritmici."
      }
    },
    {
      id: "csharp",
      name: "C#",
      symbol: "C#",
      category: "systems",
      color: "#A78BFA",
      topics: ["OOP", ".NET", "Classes"],
      desc: {
        en: "Object-oriented design, strongly typed application logic, and structured desktop or console programs.",
        it: "Programmazione orientata agli oggetti, codice tipizzato e applicazioni console o desktop ben strutturate."
      }
    },
    {
      id: "python",
      name: "Python",
      symbol: "Py",
      category: "systems",
      color: "#FBBF24",
      topics: ["Scripting", "Logic", "Automation"],
      desc: {
        en: "Clean, readable code for rapid prototyping, everyday utilities, and algorithmic exercises.",
        it: "Codice pulito e leggibile per prototipazione rapida, utility quotidiane ed esercizi algoritmici."
      }
    },
    {
      id: "html",
      name: "HTML",
      symbol: "<>",
      category: "web",
      color: "#FB923C",
      topics: ["HTML5", "Semantic", "A11y"],
      desc: {
        en: "Semantic document structure, accessible markup, and clean page architecture for the modern web.",
        it: "Struttura semantica del documento, markup accessibile e architettura pulita per pagine web moderne."
      }
    },
    {
      id: "css",
      name: "CSS",
      symbol: "{}",
      category: "web",
      color: "#38BDF8",
      topics: ["Flexbox", "Grid", "Responsive"],
      desc: {
        en: "Responsive layouts, custom properties, theming (light/dark), and polished micro-interactions.",
        it: "Layout responsive, variabili CSS, temi chiaro/scuro e micro-interazioni curate."
      }
    },
    {
      id: "js",
      name: "JavaScript",
      symbol: "JS",
      category: "web",
      color: "#FACC15",
      topics: ["ES6+", "DOM", "Events"],
      desc: {
        en: "Interactive front-end behavior, dynamic DOM rendering, state handling, and client-side i18n.",
        it: "Interattività front-end, manipolazione dinamica del DOM, gestione dello stato e traduzioni lato client."
      }
    },
    {
      id: "json",
      name: "JSON",
      symbol: "[ ]",
      category: "data",
      color: "#34D399",
      topics: ["Schemas", "Configs", "Data"],
      desc: {
        en: "Structured data modeling, configuration files, and clean key-value payloads for web apps.",
        it: "Modellazione di dati strutturati, file di configurazione e scambio di dati pulito per applicazioni web."
      }
    },
    {
      id: "bash",
      name: "Bash",
      symbol: "$_",
      category: "data",
      color: "#2DD4BF",
      topics: ["Shell", "CLI", "Automation"],
      desc: {
        en: "Shell scripting, file and process automation, and productive command-line workflows.",
        it: "Scripting da shell, automazione di file e processi e flussi di lavoro rapidi da riga di comando."
      }
    }
  ],

  /**
   * Starter project slots aligned with Andrea's stack.
   * Replace entries below with real repository titles, descriptions, and URLs.
   */
  projects: [
    {
      slot: "01",
      title: {
        en: "Systems & Algorithms Lab",
        it: "Laboratorio Sistemi e Algoritmi"
      },
      desc: {
        en: "Placeholder for a C or Python project — such as a CLI utility, data-structure implementation, or algorithmic exercise.",
        it: "Spazio dedicato a un progetto in C o Python — ad esempio un tool da terminale, una struttura dati o un esercizio algoritmico."
      },
      tags: ["C", "Python", "CLI"],
      status: "template",
      url: "https://github.com/andrea-zefi"
    },
    {
      slot: "02",
      title: {
        en: "Object-Oriented Application",
        it: "Applicazione Orientata agli Oggetti"
      },
      desc: {
        en: "Placeholder for a C# school or personal project featuring clean OOP architecture and JSON-based data persistence.",
        it: "Spazio dedicato a un progetto scolastico o personale in C# con architettura OOP e salvataggio dati in JSON."
      },
      tags: ["C#", "OOP", "JSON"],
      status: "template",
      url: "https://github.com/andrea-zefi"
    },
    {
      slot: "03",
      title: {
        en: "Interactive Web Front-End",
        it: "Front-End Web Interattivo"
      },
      desc: {
        en: "Placeholder for a responsive web app built with semantic HTML, modern CSS, JavaScript interactivity, and Bash tooling.",
        it: "Spazio dedicato a una web app responsive realizzata con HTML semantico, CSS moderno, JavaScript e script Bash."
      },
      tags: ["HTML", "CSS", "JS", "bash"],
      status: "template",
      url: "https://github.com/andrea-zefi"
    }
  ]
};
