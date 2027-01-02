// THE GERMAN VERSION. The left side of "words" is the English text on the page, the right side is the German one.
// The sub pages (one project, the internship, the degrees, the resume) are still English.
const GERMAN = {
  words: {
    // the menu and the room
    "projects": "projekte",
    "work": "arbeit",
    "contact": "kontakt",
    "where i am": "wo ich bin",
    "skills": "skills",
    "about": "über mich",
    "my time": "uhrzeit",
    "studies": "studium",
    "lights": "licht",
    // headings and buttons
    "things i made": "was ich gebaut habe",
    "where i worked": "meine arbeit",
    "where i studied": "mein studium",
    "on my shelf": "in meinem regal",
    "about me": "über mich",
    "ask the computer": "frag den computer",
    "what i did there": "was ich dort gemacht habe",
    "back inside": "zurück ins zimmer",
    "resume": "lebenslauf",
    "send": "senden",
    // the tea
    "pour us some tea": "schenk uns tee ein",
    "a little more": "noch ein bisschen",
    "nearly there": "fast voll",
    "perfect. let’s talk": "perfekt. reden wir",
    // the bookshelf
    "Languages": "Sprachen",
    "Libraries": "Bibliotheken",
    "Databases": "Datenbanken",
    // the browser tab
    "Where I am": "Wo ich bin",
    "My time": "Uhrzeit",
    // the terminal
    "try: ": "probier: ",
    "open one with: ": "öffnen mit: ",
    "which one? ": "welches? ",
    "opening ": "öffne ",
    "opening the resume": "öffne den lebenslauf",
    "no resume here yet": "noch kein lebenslauf da",
    "lights off": "licht aus",
    "lights on": "licht an",
    "nice try. tea is a better way in:": "netter versuch. mit tee klappt es besser:",
    "command not found. try help": "befehl nicht gefunden. probier help",
    // read aloud by screen readers
    "Home": "Startseite",
    "Main": "Hauptmenü",
    "Go to projects": "Zu den Projekten",
    "Terminal output": "Ausgabe des Terminals",
    "A paper room with a pinboard, bookshelf, portrait, window, clock, diploma, computer, telephone, briefcase and lamp":
      "Ein Zimmer aus Papier mit Pinnwand, Bücherregal, Porträt, Fenster, Uhr, Urkunde, Computer, Telefon, Aktentasche und Lampe",
    "Where I am: look out of the window": "Wo ich bin: aus dem Fenster schauen",
    "Projects, on the pinboard": "Projekte, an der Pinnwand",
    "Skills, on the bookshelf": "Skills, im Bücherregal",
    "About, in the portrait": "Über mich, im Porträt",
    "Terminal, on the computer": "Terminal, am Computer",
    "Contact, on the telephone": "Kontakt, am Telefon",
    "My time: look at the clock": "Uhrzeit: auf die Uhr schauen",
    "Studies, on the diploma": "Studium, auf der Urkunde",
    "Work experience, in the briefcase": "Arbeit und Berufserfahrung, in der Aktentasche",
    "Lights: dark mode": "Licht: Dunkelmodus",
    "Drink the tea": "Tee austrinken",
    "Kettle: pour the tea": "Kessel: Tee einschenken",
    "privacy": "datenschutz",
    "Ask the cat": "Frag die Katze",
    "Close the chat": "Chat schließen",
    "Cut-paper portrait": "Porträt aus Papier"
  },

  site: {
    welcome: "hi, ich bin hassan. komm rein.",
    what: "Informatikstudent im Master an der TU Dresden",
    bye: "Hab einen schönen Tag!",
    about: [
      "Hey, ich bin Muhammad Hassan Nawaz, aber nenn mich ruhig Hassan.",
      "Ich tüftle gern und will verstehen, wie Dinge wirklich funktionieren. Ich bin gern Anfänger, und es stört mich nicht, Fehler zu machen oder einen ungewöhnlichen Weg zu gehen.",
      "In letzter Zeit bin ich ziemlich viel draußen. Meistens lese ich klassische Literatur, bin im Fitnessstudio, laufe, fahre Rad, wandere oder hole Animes nach (ja, daher hat Yoruichi ihren Namen). Ich mag auch kleine Nebenquests: einen neuen Ort, eine andere Kultur oder einfach etwas, das mich neugierig macht.",
      "Ich spreche Urdu, Punjabi und Englisch und lerne gerade Deutsch (A2). Arabisch kann ich lesen, aber nicht sprechen, und ein bisschen Japanisch kenne ich auch, wahrscheinlich dank der Animes."
    ],
    place: { now: "gerade bin ich hier", city: "dresden, deutschland", time: "so spät ist es bei mir in dresden" },
    contact: "Ich nehme Dinge auseinander, verlaufe mich ein bisschen und schreibe immer zurück.",
    subject: "Hallo von deiner Portfolio-Website",
    asks: "gehst\u00a0du schon?"
  },

  // the cards on the main page
  items: {
    vanity: {
      title: "Moderationsbot",
      kind: "Discord-Bot",
      ask: ["moderationsbot", "moderiert"],
      intro: "Ein Discord-Bot, der die tägliche Moderation übernimmt und die Daten jedes Servers getrennt hält."
    },
    hotel: {
      title: "Hotelverwaltung",
      kind: "Web-App",
      ask: ["hotelverwaltung", "buchung"],
      intro: "Eine Webanwendung, die einen Hotelaufenthalt von der Buchung bis zur Rechnung begleitet."
    },
    internship: {
      title: "Praktikum in der Informatik",
      when: "Januar bis März 2026",
      where: "Regierung von Punjab, Abteilung für touristische Dienste, Lahore, Pakistan",
      ask: ["praktikum", "praktikant", "berufserfahrung", "regierung"],
      intro:
        "Drei Monate, in denen ich Papierkram einer Behörde so aufbereitet habe, dass ein Computer damit arbeiten kann."
    },
    msc: {
      when: "Jetzt, bis Oktober 2028",
      where: "Technische Universität Dresden, Deutschland",
      ask: ["masterstudium"],
      intro: "Mein Master an der TU Dresden, von maschinellem Lernen bis zum Entwurf großer Systeme."
    },
    bsc: {
      when: "September 2020 bis Dezember 2024",
      where: "Government College University Faisalabad, Pakistan",
      ask: ["bachelorstudium", "kurssprecher"],
      intro: "Hier habe ich die Grundlagen gelernt und nebenbei für meinen Jahrgang gesprochen."
    }
  },

  // Yoruichi
  chat: "Mit Yoruichi, der Katze, chatten",
  and: " und ",
  item: (title, intro) => `${title}! In Hassans Worten: „${intro}“`,
  open: title => `${title} öffnen`,
  shelf: (names, many, used) =>
    `Ja, ${names} ${many ? "stehen" : "steht"} in Hassans Regal. Ich schlafe darauf.` +
    (used ? ` Benutzt für: ${used}.` : ""),
  missing: name => `Ich habe am ganzen Regal geschnuppert, aber ${name} ist nicht da. Frag Hassan am besten direkt.`,
  seeShelf: "zum Regal",
  toContact: "Kontakt",
  write: "Hassan schreiben",
  cat: {
    placeholder: "frag mich etwas",
    hello:
      "Mrrp. Ich bin Yoruichi, Hassans Katze. Ich kenne alles in diesem Zimmer: Projekte, Skills, Studium und wie du Hassan erreichst. Was möchtest du wissen?",
    hints: ["Was hat Hassan gebaut?", "Kann Hassan Python?", "Was studiert Hassan?", "Darf ich dich streicheln?"],
    answers: [
      {
        words: [
          "projekt",
          "projekte",
          "projekten",
          "gebaut",
          "gemacht",
          "programmiert",
          "entwickelt",
          "portfolio",
          "project",
          "built"
        ],
        say: [
          "Bisher zwei: der Moderationsbot Vanity und eine Hotelverwaltung. Ich habe beide beaufsichtigt, im Schlaf."
        ],
        links: [
          ["Vanity", "#vanity"],
          ["Hotel", "#hotel"]
        ]
      },
      {
        words: [
          "skill",
          "kenntnisse",
          "fähigkeiten",
          "programmiersprache",
          "programmiersprachen",
          "programmieren",
          "technologien",
          "was kann hassan",
          "was kann er",
          "tech",
          "stack",
          "code",
          "tool"
        ],
        say: [
          "Python, C++, JavaScript und SQL, dazu Pandas, Scikit-learn, Docker, Linux und mehr. Alles steht im Regal. Frag mich einfach nach einem Namen."
        ],
        links: [["zum Regal", "#skills"]]
      },
      {
        words: [
          "studium",
          "studiert",
          "studieren",
          "studiengang",
          "ausbildung",
          "abschluss",
          "universität",
          "uni",
          "student",
          "fertig",
          "study",
          "studying",
          "degree",
          "university"
        ],
        say: [
          "Einen Master in Computer Science an der TU Dresden, bis Oktober 2028. Davor einen Bachelor in Computer Science an der Government College University Faisalabad."
        ],
        links: [
          ["der Master", "#msc"],
          ["der Bachelor", "#bsc"]
        ]
      },
      {
        words: ["erfahrung", "erfahrungen", "gearbeitet", "beruf", "firma", "karriere", "job", "experience"],
        say: [
          "Hassan hat von Januar bis März 2026 ein Informatik-Praktikum bei der Abteilung für touristische Dienste der Regierung von Punjab gemacht."
        ],
        links: [["zum Praktikum", "#internship"]]
      },
      {
        words: [
          "spricht",
          "sprache",
          "sprachen",
          "deutsch",
          "englisch",
          "urdu",
          "punjabi",
          "arabisch",
          "japanisch",
          "german",
          "language"
        ],
        say: [
          "Urdu, Punjabi und Englisch, und Deutsch ist unterwegs (A2). Arabisch kann Hassan auch lesen, und ein bisschen Japanisch kennt er auch. Ich spreche nur Miau."
        ]
      },
      {
        words: [
          "maschinelles lernen",
          "machine learning",
          "ml",
          "llm",
          "sprachmodell",
          "sprachmodelle",
          "data science"
        ],
        say: [
          "Maschinelles Lernen gehört zu beiden Abschlüssen, große Sprachmodelle kommen im Master dran, und NumPy, Pandas und Scikit-learn stehen im Regal."
        ],
        links: [
          ["der Master", "#msc"],
          ["zum Regal", "#skills"]
        ]
      },
      {
        words: [
          "kontakt",
          "kontaktieren",
          "erreichen",
          "erreiche",
          "schreiben",
          "e-mail",
          "email",
          "mail",
          "linkedin",
          "github",
          "nachricht",
          "contact"
        ],
        say: ["Mail und LinkedIn findest du beim Teekessel. Schenk dir ruhig einen Tee ein, wenn du schon da bist."],
        links: [["bring mich hin", "#contact"]]
      },
      {
        words: ["lebenslauf", "cv", "resume", "herunterladen", "download"],
        say: ["Ein Lebenslauf, frisch plattgesessen. Er ist auf Englisch."],
        links: [["zum Lebenslauf", "#resume"]]
      },
      {
        wanted: true,
        words: [
          "werkstudent",
          "werkstudentenjob",
          "werkstudentenstelle",
          "einstellen",
          "verfügbar",
          "sucht",
          "suchst",
          "auf jobsuche",
          "jobangebot",
          "stelle",
          "gehalt",
          "freelance",
          "hire",
          "looking for",
          "working student"
        ],
        say: [
          "Ja! Hassan sucht einen Werkstudentenjob oder ein Praktikum in der Softwareentwicklung, am liebsten in der Nähe von Dresden. Ich würde ihn sofort einstellen, aber ich zahle in Thunfisch."
        ],
        links: [
          ["Hassan schreiben", "#contact"],
          ["zum Lebenslauf", "#resume"]
        ]
      },
      {
        words: [
          "hobby",
          "hobbys",
          "freizeit",
          "interessen",
          "sport",
          "fitnessstudio",
          "gym",
          "laufen",
          "radfahren",
          "wandern",
          "lesen",
          "liest",
          "bücher"
        ],
        say: [
          "Klassische Literatur, Fitnessstudio, Laufen, Radfahren, Wandern und Anime. Und Nebenquests. Ich bin eher für Nickerchen."
        ],
        links: [["über Hassan", "#about"]]
      },
      {
        words: ["anime", "animes", "bleach", "manga"],
        say: [
          "Mein Name kommt aus Bleach. Die Yoruichi dort verwandelt sich in eine schwarze Katze. Ich bin einfach eine geblieben."
        ]
      },
      {
        words: ["note", "noten", "notenschnitt", "durchschnitt", "gpa", "cgpa"],
        say: ["3,75 von 4,0 im Bachelor. Das ist eine 1,3 in deutschen Noten."],
        links: [["der Bachelor", "#bsc"]]
      },
      {
        words: ["uhr", "uhrzeit", "wie spät", "zeitzone", "zeit", "time"],
        say: ["An der Wand hängt eine Uhr mit Dresdner Zeit. Ich richte mich nach Schlafenszeit."],
        links: [["zur Uhr", "#time"]]
      },
      {
        words: ["wer ist hassan", "wer hat das gemacht", "who is hassan"],
        say: [
          "Hassan ist Masterstudent an der TU Dresden und baut Bots und Systeme, die Menschen lästige Routinearbeit abnehmen."
        ],
        links: [["über Hassan", "#about"]]
      },
      {
        fallback: true,
        words: ["hassan"],
        say: [
          "Hassan ist Masterstudent an der TU Dresden und baut Bots und Systeme, die Menschen lästige Routinearbeit abnehmen."
        ],
        links: [["über Hassan", "#about"]]
      },
      {
        words: ["wo", "wohnt", "wohnst", "lebt", "ort", "stadt", "dresden", "where"],
        say: [
          "Hassan ist in Dresden. Ich wohne auf dem Teppich, weil er weich ist. Das Fenster hat die bessere Aussicht."
        ],
        links: [["aus dem Fenster schauen", "#dresden"]]
      },
      {
        words: ["telefonnummer", "handynummer", "adresse", "wie alt", "alter", "geburtstag", "freundin", "beziehung"],
        say: ["Eine gute Katze behält Geheimnisse für sich. Schreib Hassan am besten selbst."],
        links: [["Hassan schreiben", "#contact"]]
      },
      {
        words: [
          "bist du eine ki",
          "ki",
          "ai",
          "chatgpt",
          "claude",
          "roboter",
          "bist du echt",
          "bist du ein bot",
          "wie funktionierst du"
        ],
        say: [
          "Ich bin ein kleines Skript mit Schnurrhaaren, keine echte KI. Ich vergleiche deine Wörter mit dem, was auf dieser Seite steht. Nichts, was du tippst, verlässt die Seite."
        ]
      },
      {
        words: ["wer bist du", "wie heißt du", "dein name", "yoruichi"],
        say: ["Yoruichi. Zimmerkatze, Nachtwache und Chefin für Nickerchen."]
      },
      {
        words: ["streicheln", "streichel", "kraulen", "kuscheln", "brave katze", "süß", "ich liebe dich", "pet"],
        purr: true,
        say: ["Prrrrrrrr.", "Prrrr. Ein bisschen weiter links.", "Na gut. Drei Sekunden. Prrrr."]
      },
      {
        words: ["miau", "meow", "mrrp", "schnurr"],
        purr: true,
        say: ["Miau! Dein Akzent ist ausgezeichnet.", "Miau miau. Sehe ich auch so."]
      },
      {
        words: ["futter", "essen", "hunger", "hungrig", "thunfisch", "leckerli", "fisch"],
        say: ["Hast du Thunfisch gesagt? Der sollte auch auf die Kontaktseite."]
      },
      {
        words: ["witz", "witzig", "lustig", "langweilig", "joke"],
        say: [
          "Warum mögen Katzen Computer? Es ist immer eine Maus da.",
          "Ich habe drei Stunden lang einen Bug gejagt. Es war ein echter Käfer, und ich habe ihn gefressen."
        ]
      },
      {
        words: [
          "hi",
          "hallo",
          "hey",
          "hello",
          "moin",
          "servus",
          "guten morgen",
          "guten tag",
          "guten abend",
          "wie geht's",
          "wie geht es dir",
          "salam"
        ],
        say: [
          "Mrrp, hallo! Frag mich nach Hassans Projekten oder Skills.",
          "Hallo, Mensch. Ich bin gerade aufgewacht. Was möchtest du wissen?"
        ]
      },
      {
        words: ["danke", "dankeschön", "vielen dank", "tschüss", "ciao", "auf wiedersehen", "thanks", "bye"],
        say: ["Gern geschehen. Zurück zu meinem Nickerchen.", "Jederzeit. Pass beim Rausgehen auf meinen Schwanz auf."]
      }
    ],
    lost: [
      "Das ist mir zu hoch, und ich klettere viel. Ich kenne Hassans Projekte, Skills, sein Studium und die Kontaktlinks.",
      "Hmm. Ich habe den Kopf schief gelegt und weiß es trotzdem nicht. Frag mich nach Projekten, Skills oder dem Studium, oder schreib Hassan."
    ]
  }
};

/* ---------- switching. The page is always built in english first; speak(true) then swaps the words in place, and speak(false) swaps them back ---------- */
let inGerman = false;
const everyWord = new Map(Object.entries(GERMAN.words));
{
  const pair = (en, de) => {
    if (typeof en === "string" && en && de) everyWord.set(en, de);
  };
  const { place, about, ...site } = GERMAN.site;
  for (const k in site) pair(SITE[k], site[k]);
  for (const k in place) pair(SITE.place[k], place[k]);
  about.forEach((t, i) => pair(SITE.about[i], t));
  for (const p of [...SITE.projects, ...SITE.work, ...SITE.studies])
    for (const k of ["title", "kind", "when", "where", "intro"]) pair(p[k], GERMAN.items[p.id]?.[k]);
  pair(SITE.cat.placeholder, GERMAN.cat.placeholder);
  GERMAN.cat.hints.forEach((t, i) => pair(SITE.cat.hints[i], t));
  pair(`Chat with ${SITE.cat.name} the cat`, GERMAN.chat);
  pair(`${SITE.asks} Chat with ${SITE.cat.name} the cat`, `${GERMAN.site.asks} ${GERMAN.chat}`);
}
const tr = text => (inGerman && everyWord.get(text)) || text; // one word or line
const local = p => (inGerman ? { ...p, ...GERMAN.items[p.id] } : p); // one card
const spoken = new WeakMap(),
  backwards = new Map([...everyWord].map(([en, de]) => [de, en]));
const choose = german => {
  inGerman = german;
  document.documentElement.lang = german ? "de" : "en";
};
// swaps the words inside one element
function translate(root) {
  // not the sub pages, and not what was already said in the chat, the terminal or on its command buttons
  const skip = "script,style,#project,#talk,#out,#keys,#lang";
  const swap = (thing, now, put) => {
    let en = spoken.get(thing);
    if (!en) spoken.set(thing, (en = {}));
    // a line that changed in the meantime, like the one above the tea
    if (now !== en.text && now !== everyWord.get(en.text)) en.text = everyWord.has(now) ? now : backwards.get(now);
    if (en.text) put(tr(en.text));
  };
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) {
    const t = n.data.trim();
    if (t && !n.parentElement.closest(skip)) swap(n, t, to => (n.data = n.data.replace(t, () => to)));
  }
  for (const e of root.querySelectorAll("[aria-label]"))
    if (!e.closest("#project,#lang")) swap(e, e.getAttribute("aria-label"), to => e.setAttribute("aria-label", to));
}
function speak(german) {
  choose(german);
  translate(document.body);
  dispatchEvent(new Event("lang"));
}
