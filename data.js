/* Content for the work deck, case files and brief builder.
   Edit text here; the page builds itself from it.
   To add a live link: put { label: "Visit site ↗", href: "https://…" } in `links`
   and change `tag` to ["live", "● Live"]. */
window.PROJECTS = [
  {
    name: "Loyalty Studios", kind: "Photo studio · booking & admin", tag: ["live", "● Live"],
    short: "Website and studio system for a photo studio: a scroll-film opening, 7-day hourly booking, 50% Mobile Money deposits, WhatsApp receipts and reminders, and a simple admin.",
    chips: ["React", "GSAP", "Supabase", "Vercel"],
    desc: "A full website and back office for a photo studio. The home page opens like a film: a family walks into a lit set, the photographer shoots, and the pictures land as posters. Clients book any hour, seven days a week, pay a 50% deposit by MTN or Orange Money and get their receipt on WhatsApp. The owner runs everything from a phone: today's shoots, one-tap reminders, packages, days off and the photo gallery.",
    hard: "Money without a payment gateway. Deposits arrive by Mobile Money screenshot, so every online booking starts pending, the owner confirms with one tap, and unpaid bookings cancel themselves after 24 hours, all protected by database rules, rate limits and a 20-point security audit.",
    stack: ["React", "TypeScript", "GSAP", "Supabase", "Edge Functions", "Vercel"],
    links: [{ label: "Visit site ↗", href: "https://loyalty-studios.vercel.app" }]
  },
  {
    name: "STIX Luxury", kind: "E-commerce · AI try-on", tag: ["live", "● Live"],
    short: "Senator-wear shop in English and French where customers upload a photo, see themselves in the outfit, then order on WhatsApp with every detail filled in.",
    chips: ["Node.js", "AI try-on", "EN / FR", "WhatsApp"],
    desc: "An online storefront for a senator-wear tailoring house in Douala. Customers browse in English or French, upload a full-body photo and see themselves wearing an outfit before they buy, then order straight into the shop's WhatsApp with every detail filled in.",
    hard: "AI images cost money per use, so an open try-on button is an open wallet. I built a server-side quota: three previews per customer a month, a daily cap for the whole shop, and failed attempts refunded automatically.",
    stack: ["Node.js", "JavaScript", "FASHN AI API", "Render"],
    links: [{ label: "Visit site ↗", href: "https://stix-luxury.onrender.com" }]
  },
  {
    name: "FaceSort", kind: "Computer vision", tag: ["", "◆ Case study"],
    short: "Drop in a thousand event photos: FaceSort finds every face, works out who is who, and gives each guest a private folder or a “find me” selfie search.",
    chips: ["Python", "Face AI", "Docker", "Private links"],
    desc: "Drop a thousand event photos in. FaceSort finds every face, works out who is who without a single reference photo, and gives each guest a folder of only their pictures. Guests open one link with a passcode, or take a selfie and let it find them. Albums delete themselves after a set number of days.",
    hard: "Grouping faces with no labels to learn from, then letting a person correct mistakes with one tap. It runs two ways: a double-click on a laptop for tonight's event, or Docker with automatic HTTPS on a server.",
    stack: ["Python", "Face recognition", "Docker", "Cloudflare Tunnel"],
    links: []
  },
  {
    name: "Campus Services", kind: "Operations", tag: ["live", "● In operation"],
    short: "A real campus business run from one website: hostel delivery by time slot, laundry plans with live progress, and room cleaning, paid by Mobile Money.",
    chips: ["JavaScript", "Firebase", "Accounts", "MoMo"],
    desc: "A real service business on a university campus, run from one website I built: delivery to hostels with booked time slots, laundry with prepaid plans and live progress tracking, and room cleaning where each slot belongs to exactly one room.",
    hard: "The users are students and so are the operators, so nothing could need explaining. Mobile Money payment with a receipt, an admin panel you can run between classes, and database rules that keep every account private.",
    stack: ["JavaScript", "Firebase", "Firestore rules", "Mobile Money"],
    links: []
  },
  {
    name: "Saint Mary's Learning", kind: "Video learning platform", tag: ["soon", "◌ Going live soon"],
    short: "A learning platform for a college: lessons pause for questions and rewind on wrong answers, with a knowledge map, chapter tests, a learning game and class chat.",
    chips: ["Next.js", "Supabase", "Video", "Gamified"],
    desc: "A video learning platform for a secondary school. Lessons stop at checkpoints and ask a question; a wrong answer rewinds to the part that explains it. Students unlock a knowledge map topic by topic, sit chapter tests, climb a learning game and talk in class chat, while teachers see who is stuck at a glance. 122 student accounts are already set up.",
    hard: "Making a video wait for the student. Every checkpoint has to pause at the right second on any phone, remember progress if the connection drops, and never let a student skip ahead past a question they haven't answered.",
    stack: ["Next.js", "TypeScript", "Supabase", "Video checkpoints"],
    links: []
  },
  {
    name: "Douala AI", kind: "Language AI", tag: ["", "◆ Case study"],
    short: "A chatbot that talks in English, French and Duala, grounded in a scanned 1972 Duala–French dictionary I turned into data.",
    chips: ["Python", "FastAPI", "Claude API", "OCR"],
    desc: "A chatbot that talks in English, French and Duala, the language of the Douala people. Almost no Duala exists in digital form, so I made some: I ran OCR over a scanned 1972 Duala–French dictionary and turned a paper book into something an AI model could use.",
    hard: "A language with no training data is a sourcing problem. I had to get clean text out of a fifty-year-old scan, then ground the model in it so it answers in real Duala.",
    stack: ["Python", "FastAPI", "Claude API", "OCR"],
    links: []
  },
  {
    name: "Motion Studio AI", kind: "Creative tool", tag: ["", "◆ Case study"],
    short: "A motion-graphics studio in a browser tab: describe an animation, tune it on a timeline, export with real transparency for DaVinci Resolve.",
    chips: ["JavaScript", "three.js", "ProRes 4444"],
    desc: "A motion-graphics studio inside a browser tab, with nothing to install. Describe the animation, adjust it on a timeline, then export it with real transparency as ProRes 4444 or a PNG sequence that drops straight into DaVinci Resolve.",
    hard: "Transparency. Normal browser video export flattens it and editors show a black box. Getting a true alpha channel out of a web page in a format professionals accept is most of the work.",
    stack: ["JavaScript", "three.js", "ProRes 4444"],
    links: []
  },
  {
    name: "Base Global Logistics", kind: "Internship · company portfolio", tag: ["live", "● In use"],
    short: "The company portfolio for a Douala freight forwarder, built during my internship and adopted by the company.",
    chips: ["HTML", "Python", "R", "Content design"],
    desc: "During my first-year industrial attachment at Base Global Logistics Ltd, a freight-forwarding company in Douala, I built the company portfolio that presents its air and sea cargo, customs clearance and warehousing services to clients. It went through rounds of review with the Head of Sales and was approved and adopted by the company.",
    hard: "It was not my business and not my voice. I learned how a logistics company works from the field first, then revised until the people who sell those services said it represented them.",
    stack: ["HTML", "Python", "R", "Content design"],
    links: []
  }
];

window.BUILDS = [
  { id: "shop", name: "Online shop", like: "Like STIX Luxury", ico: "◈", items: [
    ["Product catalogue", "Your products with photos, colours and sizes"],
    ["WhatsApp ordering", "Orders arrive in your WhatsApp, already filled in"],
    ["AI virtual try-on", "Customers see themselves wearing the item"],
    ["English and French", "The whole shop in both languages"]] },
  { id: "ai", name: "AI feature", like: "Like Douala AI and FaceSort", ico: "✦", items: [
    ["Custom chatbot", "Answers your customers in their language"],
    ["Photo and face sorting", "Find every photo a person appears in"],
    ["Document reading", "Turn scanned paper into searchable text"],
    ["AI in your current site", "Add a smart feature without a rebuild"]] },
  { id: "site", name: "Business website", like: "Like Base Global Logistics", ico: "◎", items: [
    ["Company profile", "Your services, presented the way you sell them"],
    ["Found on Google", "Built so your business name shows up in search"],
    ["Contact and location", "WhatsApp, email and a map to your door"],
    ["Motion design", "Scroll animation that makes people stay"]] },
  { id: "ops", name: "Booking app", like: "Like Loyalty Studios and Campus Services", ico: "◷", items: [
    ["Bookings and time slots", "Customers pick a day and hour that is free"],
    ["Mobile Money deposits", "Pay by MoMo or Orange Money, receipt on WhatsApp"],
    ["Live order tracking", "Customers watch every step from their phone"],
    ["Admin panel", "Run the whole thing from your phone"]] }
];
