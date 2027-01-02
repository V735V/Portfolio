// EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.
const SITE = {
  name: "Hassan Nawaz",
  welcome: "hi, i'm hassan. come on in.",
  what: "computer science master's student at TU Dresden",

  // the last words, at the very bottom
  bye: "Have a lovely day!",

  // photo: put a picture in /images and write "images/me.jpg". Empty = the drawn portrait.
  photo: "",
  about: [
    "Hey, I'm Muhammad Hassan Nawaz, but you can call me Hassan.",
    "I like tinkering with things and understanding how they work beyond the surface. I'm comfortable being a beginner, and I don't mind making mistakes or taking the unconventional route along the way.",
    "Recently I've been touching grass quite a lot. You'll probably find me reading classic literature, at the gym, running, cycling, hiking, or catching up on anime (yes, that's where Yoruichi gets her name). I also love little side quests: a new place, a different culture, or just a random curiosity.",
    "I speak Urdu, Punjabi and English, and I'm learning German. I can also read Arabic without being able to speak it, and I know a couple of things in Japanese, probably thanks to the anime."
  ],

  // work and studies: same fields as projects, plus when and where. Add another { ... } to either list.
  work: [
    {
      id: "internship",
      ask: ["intern", "internship", "work experience", "punjab", "lahore", "tourist", "government"],
      title: "Computer science intern",
      kind: "Experience",
      art: "files",
      color: "#ee8a1d",
      when: "January to March 2026",
      where: "Government of Punjab, Department of Tourist Services, Lahore, Pakistan",
      intro: "Three months of turning government paperwork into something a computer can handle.",
      did: ["Google Apps Script", "Google Sheets", "Gmail", "Excel"],
      steps: ["Paper records", "Digitised", "Organised", "Automated"],
      story: [
        "I automated recruitment workflows using Google Apps Script, Google Sheets and Gmail.",
        "I also digitised and organised government records, maintained the licensing data for hotels and restaurants, and used Excel formulas and spreadsheets to streamline data management."
      ]
    }
  ],
  studies: [
    {
      id: "msc",
      ask: ["msc", "master", "master's", "masters", "tu dresden", "current study"],
      title: "MSc Computer Science",
      kind: "Education",
      art: "campus",
      color: "#2459ad",
      when: "Now, until October 2028",
      where: "Technische Universität Dresden, Germany",
      site: "https://tu-dresden.de",
      intro: "My master's at TU Dresden, from machine learning to how large systems are designed.",
      did: [
        "Machine Learning",
        "Systems Engineering",
        "Behind the Secret of Large Language Models",
        "Advanced Search and Problem Solving",
        "Design Patterns and Frameworks"
      ],
      story: [
        "One side of my courses is about intelligent systems: machine learning, what goes on inside large language models, and advanced search and problem solving.",
        "The other side is about building software well: systems engineering, design patterns and frameworks. I expect to graduate in October 2028."
      ]
    },
    {
      id: "bsc",
      ask: ["bsc", "bachelor", "bachelor's", "bachelors", "faisalabad", "class representative"],
      title: "BSc Computer Science",
      kind: "Education",
      art: "cap",
      color: "#2f8f4e",
      when: "September 2020 to December 2024",
      where: "Government College University Faisalabad, Pakistan",
      site: "https://gcuf.edu.pk",
      grade: "CGPA 3.75 / 4.0 (German grade: 1.3)",
      intro: "Where I learned the foundations, and spoke up for my class along the way.",
      did: ["Data Structures and Algorithms", "Operating Systems", "Database Systems", "Artificial Intelligence"],
      // shown instead of the plain course list: [course, what I learned]
      learned: [
        ["Data Structures and Algorithms", "Choosing the right structure, and knowing what it costs."],
        ["Operating Systems", "How processes share a computer without getting in each other's way."],
        ["Database Systems", "Designing tables that stay clean as the data grows, as in my hotel project."],
        ["Artificial Intelligence", "How a computer searches for a good answer, from simple rules to A*."]
      ],
      story: [
        "My bachelor's covered how computers work, and how to build software for them.",
        "I was class representative, serving as the liaison between faculty and students and coordinating academic communication."
      ]
    }
  ],

  skills: [
    { shelf: "Languages", books: ["Python", "C++", "JavaScript", "SQL", "HTML", "CSS"] },
    { shelf: "Libraries", books: ["NumPy", "Pandas", "Scikit-learn", "Discord.py"] },
    { shelf: "Databases", books: ["SQLite", "MySQL"] },
    { shelf: "Tools", books: ["Git", "GitHub", "GitLab", "Docker", "Pytest", "Replit", "Linux", "Oracle Cloud"] }
  ],

  // what is outside the window. Moved? Change the words here (the drawing is in script.js, under "the view").
  place: { now: "right now i'm here", city: "dresden, germany", zone: "Europe/Berlin", time: "my time in dresden" },

  // the resume page: pages are pictures of the PDF to read on screen, file is what people download.
  // When your CV changes, replace both. Set resume to null to hide it.
  resume: { file: "files/Hassan_Nawaz_CV.pdf", pages: ["files/Hassan_Nawaz_CV.png"] },

  contact: "I take things apart, get a little lost, and always write back.",
  // the page behind "privacy" at the very bottom. A link to "mail" opens the same mail as on the contact page. Change it when the host changes, or when the site starts to send or save something new
  privacy: {
    updated: "December 2026",
    parts: [
      [
        "Hosting",
        'This site is hosted by GitHub Pages, a service of GitHub, Inc. in the USA. When you visit, GitHub processes technical data such as your IP address, the time and the page you opened, so the site works and stays safe. The legal basis is Art. 6(1)(f) GDPR, my legitimate interest in a safe and working website. More in <a href="https://docs.github.com/site-policy/privacy-policies/github-privacy-statement" target="_blank" rel="noopener">GitHub’s privacy statement</a>.'
      ],
      [
        "What this site remembers",
        "Only the language you chose and whether the lights are on or off. This stays in your browser, and you can delete it there. There are no cookies, no tracking and no ads, and the fonts come from this site itself."
      ],
      [
        "The cat and the terminal",
        "They answer inside your browser. What you type is not sent anywhere and not saved."
      ],
      [
        "The German translation",
        "The German texts are part of this site. Switching the language uses no translation service, so nothing is sent anywhere. For now only the main page is in German. It is not a certified translation and my own German is still basic, so there may be some mistakes."
      ],
      [
        "If you email me",
        "I use your address and your message only to answer you, and I delete them when they are no longer needed. The legal basis is Art. 6(1)(b) or (f) GDPR."
      ],
      [
        "Links",
        "LinkedIn, GitHub, Discord and the websites of my universities and workplaces have their own privacy rules. They only get data from you when you open them."
      ],
      [
        "Your rights",
        'Write to Muhammad Hassan Nawaz by <a href="mail">mail</a>. You can ask me what data I have about you, and have it corrected, deleted, limited or handed over to you. You can object to processing that is based on legitimate interest. You can also complain to a data protection authority, for example <a href="https://www.datenschutz.sachsen.de/kontakt.html" target="_blank" rel="noopener">the one in Saxony, Germany</a>.'
      ]
    ]
  },
  links: [
    { label: "mail", url: "mailto:hassannaawz@gmail.com", subject: "Hello from your portfolio website" },
    { label: "linkedin", url: "https://www.linkedin.com/in/hassannaawz" },
    { label: "github", url: "https://github.com/V735V" }
  ],

  // the chat cat. "ask" on a project (below) and on studies and work (above) lists words that bring it up.
  // what the cat says on the last page
  asks: "are\u00a0you leaving?",
  cat: {
    name: "Yoruichi",
    placeholder: "ask me something",
    hello:
      "Mrrp. I'm Yoruichi, Hassan's studio cat. I know what's in this room: projects, skills, studies and how to reach Hassan. What would you like to know?",
    hints: ["What has Hassan built?", "Does Hassan know Python?", "What is Hassan studying?", "Can I pet you?"],
    nicknames: {
      "C++": ["cpp"],
      "JavaScript": ["js"],
      "Scikit-learn": ["sklearn", "scikit"],
      "Discord.py": ["discord"],
      "Oracle Cloud": ["oracle", "cloud"]
    },
    notOnShelf: [
      "Java",
      "React",
      "TypeScript",
      "PHP",
      "Rust",
      "Kotlin",
      "Swift",
      "Ruby",
      "C#",
      "Angular",
      "Vue",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "AWS",
      "Azure",
      "Kubernetes",
      "TensorFlow",
      "PyTorch",
      "Django",
      "Flask"
    ],
    answers: [
      {
        words: ["project", "built", "build", "made", "make", "portfolio", "work on"],
        say: [
          "Two things so far: a moderation bot called Vanity and a hotel management system. I supervised both of them, asleep."
        ],
        links: [
          ["Vanity", "#vanity"],
          ["hotel", "#hotel"]
        ]
      },
      {
        words: [
          "skill",
          "tech",
          "stack",
          "programming",
          "programming language",
          "coding",
          "code",
          "tool",
          "technologies"
        ],
        say: [
          "Python, C++, JavaScript and SQL, plus Pandas, Scikit-learn, Docker, Linux and more. They're all on the shelf. Ask me about one by name."
        ],
        links: [["see the shelf", "#skills"]]
      },
      {
        words: ["study", "studying", "studies", "education", "degree", "university", "course", "student", "graduate"],
        say: [
          "A master's in Computer Science at TU Dresden, until October 2028. Before that, a bachelor's in Computer Science at Government College University Faisalabad."
        ],
        links: [
          ["the master's", "#msc"],
          ["the bachelor's", "#bsc"]
        ]
      },
      {
        words: ["experience", "job", "worked", "at work", "career", "company"],
        say: [
          "Hassan was a computer science intern at the Government of Punjab's Department of Tourist Services, from January to March 2026."
        ],
        links: [["open the internship", "#internship"]]
      },
      {
        words: ["speak", "spoken", "language", "german", "deutsch", "english", "urdu", "punjabi", "arabic", "japanese"],
        say: [
          "Urdu, Punjabi and English, and German is on the way (A2). Hassan can also read Arabic, and knows a little Japanese. I only speak meow."
        ]
      },
      {
        words: ["machine learning", "ml", "llm", "large language model", "data science"],
        say: [
          "Machine learning is part of both degrees, large language models are in the master's, and NumPy, Pandas and Scikit-learn are on the shelf."
        ],
        links: [
          ["the master's", "#msc"],
          ["see the shelf", "#skills"]
        ]
      },
      {
        words: ["contact", "email", "mail", "reach", "linkedin", "github", "message", "talk to hassan", "get in touch"],
        say: ["The mail and LinkedIn links are next to the kettle. Pour some tea while you're there."],
        links: [["take me there", "#contact"]]
      },
      {
        words: ["resume", "résumé", "cv", "curriculum vitae", "download"],
        say: ["One resume, freshly sat on."],
        links: [["open the resume", "#resume"]]
      },
      {
        wanted: true,
        words: [
          "hire",
          "hiring",
          "available",
          "availability",
          "internship offer",
          "salary",
          "working student",
          "freelance",
          "looking for",
          "look for",
          "job offer",
          "need a job",
          "want a job",
          "open to work",
          "werkstudent"
        ],
        say: [
          "Yes! Hassan is looking for a working student job or internship in software, ideally near Dresden. I'd hire Hassan myself, but I pay in tuna."
        ],
        links: [
          ["contact Hassan", "#contact"],
          ["open the resume", "#resume"]
        ]
      },
      {
        words: [
          "hobby",
          "hobbies",
          "for fun",
          "free time",
          "interests",
          "sport",
          "gym",
          "running",
          "cycling",
          "hiking",
          "reading",
          "books"
        ],
        say: ["Classic literature, the gym, running, cycling, hiking and anime. And side quests. I prefer naps."],
        links: [["about Hassan", "#about"]]
      },
      {
        words: ["anime", "bleach", "manga"],
        say: ["My name comes from Bleach. That Yoruichi turns into a black cat. I just stayed one."]
      },
      {
        words: ["grade", "gpa", "cgpa", "marks"],
        say: ["3.75 out of 4.0 in the bachelor's. That's a 1.3 in German grades."],
        links: [["the bachelor's", "#bsc"]]
      },
      {
        words: ["time", "clock", "timezone", "time zone"],
        say: ["There's a clock on the wall, set to Dresden time. I go by nap time."],
        links: [["look at the clock", "#time"]]
      },
      {
        words: ["who is hassan", "who's hassan", "who made this"],
        say: [
          "Hassan is a master's student in Computer Science at TU Dresden who builds bots and systems that take repetitive work off people's hands."
        ],
        links: [["about Hassan", "#about"]]
      },
      {
        fallback: true,
        words: ["hassan"],
        say: [
          "Hassan is a master's student in Computer Science at TU Dresden who builds bots and systems that take repetitive work off people's hands."
        ],
        links: [["about Hassan", "#about"]]
      },
      {
        words: ["where", "live", "based", "location", "dresden", "city"],
        say: ["Hassan is in Dresden, Germany. I live on the rug, because it's soft. The window has the better view."],
        links: [["look out the window", "#dresden"]]
      },
      {
        words: ["phone number", "address", "how old", "birthday", "girlfriend", "relationship", "age"],
        say: ["A good cat keeps secrets. You can write to Hassan yourself."],
        links: [["contact Hassan", "#contact"]]
      },
      {
        words: [
          "are you ai",
          "are you real",
          "are you an ai",
          "ai",
          "chatgpt",
          "claude",
          "robot",
          "are you a bot",
          "how do you work"
        ],
        say: [
          "I'm a small script with whiskers, not a real AI. I match your words to what's on this site, and nothing you type leaves this page."
        ]
      },
      {
        words: ["who are you", "your name", "you called", "yoruichi"],
        say: ["Yoruichi. Studio cat, night watch and head of naps."]
      },
      {
        words: ["pet", "stroke", "good cat", "good kitty", "cute", "cuddle", "scratch", "love you"],
        purr: true,
        say: ["Prrrrrrrr.", "Prrrr. A little to the left.", "Fine. Three seconds. Prrrr."]
      },
      {
        words: ["meow", "miau", "mrrp", "purr", "nya"],
        purr: true,
        say: ["Meow! Your accent is excellent.", "Meow meow. Agreed."]
      },
      {
        words: ["food", "hungry", "tuna", "treat", "fish", "eat"],
        say: ["Did you say tuna? I'd like to add tuna to the contact page."]
      },
      {
        words: ["joke", "funny", "bored"],
        say: [
          "Why do cats like computers? There's always a mouse.",
          "I chased a bug for three hours. It was a real one, and I ate it."
        ]
      },
      {
        words: ["hi", "hello", "hey", "hallo", "salam", "good morning", "good evening", "how are you"],
        say: [
          "Mrrp, hello! Ask me about Hassan's projects or skills.",
          "Hello, human. I just woke up. What would you like to know?"
        ]
      },
      {
        words: ["thanks", "thank you", "danke", "shukria", "bye", "goodbye"],
        say: ["You're welcome. Back to my nap.", "Any time. Mind the tail on your way out."]
      }
    ],
    lost: [
      "That one went over my ears. I know about Hassan's projects, skills, studies and contact links.",
      "Hmm. I tilted my head and still don't know. Try asking about projects, skills or studies, or write to Hassan."
    ]
  },

  // art: "campus", "files", "cap", "ticket", "shield", "key", "boat", "lantern", "radio", "leaf", "planet" or "lemon"
  // or image: "images/project.jpg" to use your own picture.
  // name: "Vanity" is the heading on the project's own page, when it should differ from the title on the card.
  // code: "https://github.com/..." adds a "view code" link, demo: "https://discord.gg/..." adds "try the demo server".
  // gallery: ["images/a.jpg", "images/b.jpg"] adds pictures to the project page.
  projects: [
    {
      id: "vanity",
      ask: ["vanity", "moderation", "moderation bot", "moderate", "anti-raid"],
      title: "Moderation Bot",
      name: "Vanity",
      kind: "Discord bot",
      art: "shield",
      color: "#d93a2b",
      code: "https://github.com/V735V/Vanity",
      demo: "https://discord.gg/TnpdxPCjPW",
      intro: "A Discord bot that handles the routine moderation and keeps every server's data separate.",
      did: [
        "Python",
        "Discord.py",
        "Discord API",
        "SQLite",
        "Docker",
        "Pytest",
        "GitHub Actions",
        "Linux",
        "Oracle Cloud"
      ],
      steps: ["Live event", "Permission check", "Moderation case", "Activity log"],
      story: [
        "I originally built Vanity for a private Discord community. It gives moderators numbered cases, temporary bans, activity logs, member verification and protection against join raids. The code on GitHub is a public version with no server data or credentials.",
        "Some of it runs on its own. Admins can mark a channel as restricted, and Vanity deletes anything posted there by non-moderators and mutes, kicks or bans the sender. If many accounts join within seconds, it can time out, kick or ban accounts that are too new.",
        "One bot can serve several servers, so every record, setting and log belongs to exactly one of them, and tests check that they never mix.",
        "It also has to survive a restart. Before a lockdown it saves each channel's permissions, so unlocking puts back exactly what was there. Temporary bans still end on time, and a newer permanent ban cancels the old timer.",
        "I deployed it with Docker to a Linux server on Oracle Cloud and maintained it there."
      ]
    },
    {
      id: "hotel",
      ask: ["hotel", "hotel management", "booking"],
      title: "Hotel Management",
      kind: "Web app",
      art: "key",
      color: "#f2b61f",
      intro: "A web application that follows a hotel stay from the booking to the bill.",
      did: ["SQL", "HTML", "CSS", "JavaScript"],
      steps: ["Booking", "Check-in", "Check-out", "Billing"],
      story: [
        "The system covers the daily work of a hotel in one place: bookings, check-ins, check-outs and billing.",
        "I designed the SQL database and built the front-end interfaces in HTML, CSS and JavaScript."
      ]
    }
  ]
};
