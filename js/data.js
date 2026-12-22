/**
 * Bilingual data store (EN / IT) for Andrea Zefi's minimal portfolio.
 * Works on GitHub Pages, local dev servers, and directly via file://.
 */
window.PORTFOLIO_DATA = {
  meta: {
    name: "Andrea Zefi",
    githubUrl: "https://github.com/andrea-zefi",
    school: 'I.I.S. "G. Vallauri" Fossano'
  },

  i18n: {
    en: {
      page: {
        title: "Andrea Zefi — Portfolio",
        description:
          "Andrea Zefi — 4th-year Computer Science student at I.I.S. G. Vallauri Fossano. Minimal bilingual portfolio showcasing C, C#, Python, HTML, CSS, JavaScript, JSON, and Bash."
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
        contact: "Contact",
        applications: "Applications",
        fileConverter: "File Converter",
        fileConverterMeta: "universal"
      },
      hero: {
        eyebrow: 'I.I.S. "G. Vallauri" Fossano · 4th Year CS',
        title: "Computer Science student building simple, structured software.",
        subtitle:
          "I'm Andrea Zefi. I study computer science in Fossano, Italy, and work with C, C#, Python, HTML, CSS, JavaScript, JSON, and Bash.",
        ctaProjects: "View projects",
        ctaContact: "Contact",
        placeholderCaption: "Photo placeholder"
      },
      about: {
        title: "About",
        p1: 'I\'m Andrea Zefi, a 4th-year Computer Science student at I.I.S. "G. Vallauri" in Fossano (Piedmont, Italy). I focus on understanding fundamentals clearly — from low-level C programs to object-oriented code in C#, Python scripting, and clean front-end web pages.',
        p2: "Alongside code, I use JSON for structured data and Bash for everyday command-line workflows. This site is kept intentionally minimal and grows as I publish new school and personal projects.",
        factSchoolLabel: "School",
        factYearLabel: "Track",
        factYearValue: "4th Year · Computer Science",
        factLocationLabel: "Location",
        factLocationValue: "Fossano (CN), Italy",
        factLangsLabel: "Languages",
        factLangsValue: "Italian, English"
      },
      skills: {
        title: "Skills",
        subtitle: "Languages, markup, data formats, and shell scripting.",
        filterAll: "All",
        filterSystems: "Systems & Software",
        filterWeb: "Web",
        filterData: "Data & Shell",
        catSystems: "systems",
        catWeb: "web",
        catData: "data / shell"
      },
      projects: {
        title: "Projects",
        subtitle: "Built tools and placeholder slots ready for upcoming repositories.",
        viewGithub: "GitHub profile ↗",
        placeholderTag: "placeholder",
        statusLive: "live",
        repoLink: "GitHub ↗",
        openLink: "Open app →",
        note: "Click File Converter to try it locally in your browser. Update the remaining entries in js/data.js as new repositories are published."
      },
      education: {
        title: "Education",
        date: "4th Year · Ongoing",
        location: "Fossano (CN), Italy",
        track: "Computer Science & Telecommunications (Informatica)",
        desc: "Coursework covering programming fundamentals, algorithms, object-oriented development, front-end web technologies, structured data, and command-line tooling."
      },
      contact: {
        title: "Contact",
        subtitle: "Open to conversations about code, school projects, and collaboration.",
        locationLabel: "Location",
        locationValue: "Fossano (CN), Italy",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email",
        emailPlaceholder: "you@example.com",
        messageLabel: "Message",
        messagePlaceholder: "Write a message...",
        sendBtn: "Send message",
        demoHint: "Front-end demo only.",
        errRequired: "Please fill in your name, email, and message.",
        errEmail: "Please enter a valid email address.",
        successDemo: "Thanks, {name}. Validation passed (demo only — no backend connected)."
      },
      footer: {
        builtWith: "HTML · CSS · JS · JSON",
        backToTop: "Top ↑"
      }
    },

    it: {
      page: {
        title: "Andrea Zefi — Portfolio",
        description:
          "Andrea Zefi — Studente del 4° anno di Informatica presso l'I.I.S. G. Vallauri di Fossano. Portfolio minimale bilingue con C, C#, Python, HTML, CSS, JavaScript, JSON e Bash."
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
        contact: "Contatti",
        applications: "Applicazioni",
        fileConverter: "Convertitore File",
        fileConverterMeta: "universale"
      },
      hero: {
        eyebrow: 'I.I.S. "G. Vallauri" Fossano · 4ª Informatica',
        title: "Studente di Informatica, creo software semplice e strutturato.",
        subtitle:
          "Sono Andrea Zefi. Studio informatica a Fossano e lavoro con C, C#, Python, HTML, CSS, JavaScript, JSON e Bash.",
        ctaProjects: "Vedi progetti",
        ctaContact: "Contatti",
        placeholderCaption: "Spazio foto"
      },
      about: {
        title: "Chi sono",
        p1: 'Sono Andrea Zefi, studente del 4° anno di Informatica all\'I.I.S. "G. Vallauri" di Fossano (CN). Mi concentro sulle basi: dai programmi a basso livello in C al codice orientato agli oggetti in C#, scripting in Python e pagine web pulite.',
        p2: "Oltre al codice, uso JSON per dati strutturati e Bash per il lavoro quotidiano da terminale. Questo sito resta volutamente essenziale e crescerà man mano che pubblico nuovi progetti scolastici e personali.",
        factSchoolLabel: "Scuola",
        factYearLabel: "Indirizzo",
        factYearValue: "4ª Superiore · Informatica",
        factLocationLabel: "Posizione",
        factLocationValue: "Fossano (CN), Italia",
        factLangsLabel: "Lingue",
        factLangsValue: "Italiano, Inglese"
      },
      skills: {
        title: "Competenze",
        subtitle: "Linguaggi, markup, formati dati e scripting da shell.",
        filterAll: "Tutti",
        filterSystems: "Sistemi & Software",
        filterWeb: "Web",
        filterData: "Dati & Shell",
        catSystems: "sistemi",
        catWeb: "web",
        catData: "dati / shell"
      },
      projects: {
        title: "Progetti",
        subtitle: "Strumenti realizzati e spazi segnaposto pronti per i prossimi repository.",
        viewGithub: "Profilo GitHub ↗",
        placeholderTag: "placeholder",
        statusLive: "online",
        repoLink: "GitHub ↗",
        openLink: "Apri app →",
        note: "Clicca Convertitore File per provarlo direttamente nel browser. Aggiorna le altre schede in js/data.js quando pubblichi nuovi repository."
      },
      education: {
        title: "Percorso",
        date: "4° Anno · In corso",
        location: "Fossano (CN), Italia",
        track: "Informatica e Telecomunicazioni (Indirizzo Informatica)",
        desc: "Studio dei fondamenti di programmazione, algoritmi, sviluppo orientato agli oggetti, tecnologie web front-end, dati strutturati e strumenti da riga di comando."
      },
      contact: {
        title: "Contatti",
        subtitle: "Disponibile per confrontarsi su codice, progetti scolastici e collaborazioni.",
        locationLabel: "Posizione",
        locationValue: "Fossano (CN), Italia",
        nameLabel: "Nome",
        namePlaceholder: "Il tuo nome",
        emailLabel: "Email",
        emailPlaceholder: "nome@esempio.it",
        messageLabel: "Messaggio",
        messagePlaceholder: "Scrivi un messaggio...",
        sendBtn: "Invia messaggio",
        demoHint: "Solo demo front-end.",
        errRequired: "Compila nome, email e messaggio.",
        errEmail: "Inserisci un indirizzo email valido.",
        successDemo: "Grazie, {name}. Validazione superata (solo demo — nessun backend collegato)."
      },
      footer: {
        builtWith: "HTML · CSS · JS · JSON",
        backToTop: "Su ↑"
      }
    }
  },

  skills: [
    {
      name: "C",
      category: "systems",
      topics: "pointers · memory · algorithms",
      desc: {
        en: "Procedural programming, low-level logic, and algorithmic problem solving.",
        it: "Programmazione procedurale, logica a basso livello e algoritmi."
      }
    },
    {
      name: "C#",
      category: "systems",
      topics: "oop · .net · classes",
      desc: {
        en: "Object-oriented design and structured console or desktop applications.",
        it: "Sviluppo orientato agli oggetti e applicazioni strutturate."
      }
    },
    {
      name: "Python",
      category: "systems",
      topics: "scripting · logic · automation",
      desc: {
        en: "Readable scripts for quick tools, exercises, and everyday automation.",
        it: "Script leggibili per utility rapide, esercizi e automazione."
      }
    },
    {
      name: "HTML",
      category: "web",
      topics: "html5 · semantic · accessibility",
      desc: {
        en: "Semantic page structure and accessible markup for web documents.",
        it: "Struttura semantica e markup accessibile per pagine web."
      }
    },
    {
      name: "CSS",
      category: "web",
      topics: "flexbox · grid · responsive",
      desc: {
        en: "Clean layout systems, custom properties, and responsive design.",
        it: "Layout puliti, variabili CSS e design responsive."
      }
    },
    {
      name: "JavaScript",
      category: "web",
      topics: "es6+ · dom · events",
      desc: {
        en: "Interactive UI behavior, DOM rendering, and client-side translations.",
        it: "Interattività UI, manipolazione del DOM e traduzioni lato client."
      }
    },
    {
      name: "JSON",
      category: "data",
      topics: "schemas · configs · data",
      desc: {
        en: "Structured data modeling, configuration files, and web payloads.",
        it: "Modellazione di dati strutturati, configurazioni e payload web."
      }
    },
    {
      name: "bash",
      category: "data",
      topics: "shell · cli · automation",
      desc: {
        en: "Shell scripting and efficient command-line workflows.",
        it: "Scripting da shell e flussi di lavoro da riga di comando."
      }
    }
  ],

  /**
   * Projects list — set previewType: "converter" for a live mini-UI wireframe preview.
   * Set internal: true for local pages on this site (opens in the same tab).
   */
  projects: [
    {
      id: "01",
      previewLabel: "file-converter.html",
      previewType: "converter",
      title: {
        en: "Universal File Converter",
        it: "Convertitore File Universale"
      },
      desc: {
        en: "Client-side converter for images, text, code, audio, video, and multi-file PDF merging — plus video-to-audio extraction.",
        it: "Convertitore lato client per immagini, testo, codice, audio, video e unione multi-file in PDF — con estrazione audio dai video."
      },
      stack: "HTML · CSS · JS · Canvas · Web Audio",
      status: "live",
      url: "file-converter.html",
      internal: true
    },
    {
      id: "02",
      previewLabel: "project_02.png",
      title: {
        en: "Project Title 02",
        it: "Titolo Progetto 02"
      },
      desc: {
        en: "Reserved for a C or Python project — CLI tool, data structure, or coursework.",
        it: "Spazio per un progetto in C o Python — tool CLI, struttura dati o esercizio."
      },
      stack: "C · Python",
      status: "placeholder",
      url: "https://github.com/andrea-zefi"
    },
    {
      id: "03",
      previewLabel: "project_03.png",
      title: {
        en: "Project Title 03",
        it: "Titolo Progetto 03"
      },
      desc: {
        en: "Reserved for a C# application using object-oriented design and JSON data.",
        it: "Spazio per un'applicazione C# orientata agli oggetti con dati in JSON."
      },
      stack: "C# · JSON",
      status: "placeholder",
      url: "https://github.com/andrea-zefi"
    }
  ]
};
