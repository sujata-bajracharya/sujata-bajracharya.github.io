/**
 * Personal portfolio data. Update this file to change the identity,
 * project index and case-study content.
 */

const EMAIL = "contact@sujata-bajracharya.com.np";

export const site = {
  name: "Sujata Bajracharya",
  shortName: "SB",
  role: "Product Designer",
  url: "https://sujata.framer.website",
  email: EMAIL,
  /**
   * Optional form endpoint (e.g. a Formspree URL) for the "Start a project" form.
   * Leave empty to have the form open the visitor's email app with the enquiry prefilled.
   */
  formEndpoint: "" as string,
  location: "Lalitpur, Nepal",
  timeZone: "Asia/Kathmandu",
  availability: "Open to product design opportunities",
  description:
    "Sujata Bajracharya is a product designer in Lalitpur, Nepal, creating thoughtful, user-centred digital experiences.",
  intro: {
    headline: "I bridge aesthetics and functionality to create digital experiences that engage, inspire and convert.",
    bio: "Product designer based in Lalitpur, Nepal. Currently working at",
    company: { name: "Yirifi.ai", url: "https://www.yirifi.ai/" },
    bioEnd: "and building practical, user-centred products.",
  },
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sujata-bajracharya/" },
    { label: EMAIL, href: `mailto:${EMAIL}` },
  ],
} as const;

export type Category = "Brand" | "Product";
export type ArtKind = "app" | "dashboard" | "identity" | "swatches" | "poster" | "pattern" | "type";

export type Palette = {
  field: string;
  ink: string;
  accent: string;
  soft: string;
};

export type Project = {
  slug: string;
  title: string;
  category: Category;
  years: string;
  role: string;
  scope: string[];
  industry: string[];
  team: string;
  summary: string;
  headline: string;
  palette: Palette;
  cover: ArtKind;
  coverImage?: string;
  coverVideo?: string;
  /** Static browser-mockup banner shown at the top of the case study (falls back to the cover). */
  banner?: string;
  context: string[];
  challenge: string[];
  approach: { title: string; body: string }[];
  outcomes: { value: string; label: string }[];
  gallery: { kind: ArtKind; caption: string; wide?: boolean; video?: string; poster?: string }[];
  /** Colours and notes describing the visual system. */
  visualSystem?: { colors: { name: string; hex: string; use: string }[]; notes: string[] };
  /** Mobile app section: a mockup of the key screens, an animated walkthrough and the screens themselves. */
  mobileApp?: {
    intro: string;
    mockup: string;
    video: string;
    poster: string;
    caption: string;
    screens: { src: string; title: string; caption: string }[];
  };
  reflection: string;
  /** Keep the project’s content but leave it off the site (index, menus, sitemap, case study page). */
  hidden?: boolean;
};

const allProjects: Project[] = [
  {
    slug: "yirifi",
    title: "Yirifi",
    category: "Product",
    years: "2025",
    role: "Lead UI/UX Designer",
    scope: ["Product design", "Marketing website", "Web app", "Design system"],
    industry: ["AI", "Compliance", "Web3"],
    team: "Remote product and engineering team, Singapore",
    summary:
      "The marketing site and web platform for Yirifi.ai — an AI-driven compliance and risk intelligence product for the digital-asset industry.",
    headline: "Turning regulations, risk data and AI agents into a product compliance teams can actually read",
    palette: { field: "#ECE7DC", ink: "#25211B", accent: "#B9825D", soft: "#D9D1C2" },
    cover: "app",
    coverImage: "/work/yirifi-site.png",
    coverVideo: "/work/yirifi-website-showcase.webm",
    banner: "/work/yirifi/banner.webp",
    context: [
      "Yirifi.ai is a digital-asset intelligence and compliance platform. It brings together a regulatory database spanning 251 jurisdictions, crypto risk analytics, a Web3 vendor marketplace, a knowledge base, regulatory news and a set of specialised AI agents — all aimed at compliance officers, risk managers, legal advisors and investors working in crypto.",
      "As the designer on the product, I worked on two connected surfaces: the public marketing website that explains what Yirifi does and who it is for, and the web platform where users search regulations, follow news, compare vendors and review risk.",
    ],
    challenge: [
      "The subject matter is dense and specialised. A single regulatory update carries a source, a jurisdiction, a category, highlights and tags; a vendor has a team size, founding year, specialisms and a risk profile. Shown all at once, it quickly becomes a wall of text that only an expert would attempt to read.",
      "The two surfaces also had different jobs. The website had to feel premium and confident enough to win trust from institutions, while the platform had to stay calm, light and scannable for people who use it as a daily research tool.",
    ],
    approach: [
      { title: "Two moods, one brand", body: "Gave the marketing site a dark, cinematic look with a serif display face, and the platform a light, quiet workspace — tied together by the same logo, amber actions and purple accents." },
      { title: "Summaries before detail", body: "Every dense record — a news item, a vendor, a risk — gets a short card first: title, source, a few tags. The full detail opens only when someone asks for it." },
      { title: "Search as the front door", body: "Put a prominent search with trending keywords at the top of the platform and a ⌘K ‘Go to’ shortcut in the header, so experienced users can jump straight to what they need." },
    ],
    visualSystem: {
      colors: [
        { name: "Amber", hex: "#F09C08", use: "Primary actions on the website: Get Started, Explore the Platform" },
        { name: "Coral", hex: "#E8804F", use: "Gradient accent on key headline words" },
        { name: "Pink", hex: "#E06494", use: "End of the headline gradient, highlights" },
        { name: "Night", hex: "#0B0B10", use: "Marketing website background" },
        { name: "Plum", hex: "#581C60", use: "Platform header and banners" },
        { name: "Orchid", hex: "#A434AC", use: "Platform buttons and active states" },
      ],
      notes: [
        "The marketing site pairs a high-contrast serif for headlines — with italic or gradient words for emphasis — with a clean sans-serif for body copy and UI. The platform uses the sans-serif throughout, so dense screens stay neutral and easy to scan.",
        "Cards, chips and tags follow one shared pattern across both surfaces: rounded corners, a small icon, a short title and one line of supporting text. That consistency is what lets very different kinds of data — regulations, vendors, risks — feel like parts of the same product.",
      ],
    },
    outcomes: [
      { value: "2", label: "Connected surfaces: marketing site and web platform" },
      { value: "8", label: "Products presented as one consistent suite" },
      { value: "4", label: "Ways to view risk data: heatmap, tree, sunburst, table" },
    ],
    gallery: [
      {
        kind: "app",
        caption: "Platform walkthrough",
        wide: true,
        video: "/work/yirifi-app-showcase.webm",
        poster: "/work/yirifi-site.png",
      },
    ],
    reflection:
      "The hardest part of designing for compliance isn’t making it look serious — it’s making it readable. Showing a short summary first and the full detail on request, with the same card pattern everywhere, did more for usability than any visual flourish.",
  },
  {
    slug: "nmc",
    title: "NMC",
    category: "Product",
    years: "2024",
    role: "UI/UX Designer",
    scope: ["Website design", "Information architecture", "Responsive UI"],
    industry: ["Healthcare", "Medical education"],
    team: "Designer with client stakeholders",
    summary:
      "A website for National Medical College, Birgunj — a medical college and teaching hospital — serving patients, students and staff from one homepage.",
    headline: "One website for a hospital and a medical college, without burying what patients need most",
    palette: { field: "#E7E8E5", ink: "#1E2A28", accent: "#657D78", soft: "#CDD5D2" },
    cover: "dashboard",
    coverImage: "/work/nmc.png",
    coverVideo: "/work/nmc-website-showcase.webm",
    banner: "/work/nmc/banner.webp",
    context: [
      "National Medical College (NMC) in Birgunj, Nepal, was established in 2001 under the chairmanship of Prof. Dr. Jainuddin Ansari. It is affiliated to Tribhuvan University, recognised by the Nepal Medical Council, and runs medical, dental, nursing and paramedical programmes alongside a teaching hospital.",
      "That means the website serves very different visitors at the same time: patients looking for a doctor, an appointment or a lab report; prospective students comparing programmes; and students and faculty following notices, research and journal updates.",
    ],
    challenge: [
      "A hospital and a college pull a homepage in opposite directions. Patients often arrive with an urgent need and little patience, while students and researchers want depth — departments, faculty, programmes, news and continuing professional development (CPD).",
      "The site had to bring all of that together under one clear structure, keep the most time-sensitive actions in reach on every page, and still feel welcoming rather than clinical.",
    ],
    approach: [
      { title: "Urgent things, always visible", body: "Put the government-programme helpline and emergency numbers in a slim top bar, and pinned Book Appointment and Lab Report as coloured buttons at the right of the header, apart from the menu." },
      { title: "Hospital and college, side by side", body: "Split the navigation into Hospital, College, Research, News and CPD, and paired Academic Programs with Hospital Services on the homepage so each audience finds its own way in." },
      { title: "Warm, not clinical", body: "Used real photography of students, doctors and labs, a deep forest green, rounded cards and italic serif accents, so a medical institution still feels human and approachable." },
    ],
    visualSystem: {
      colors: [
        { name: "Forest", hex: "#093F3C", use: "Institute introduction band and key figures" },
        { name: "Green", hex: "#126330", use: "Primary buttons, tags and quote marks" },
        { name: "Leaf", hex: "#27A539", use: "Book Appointment and italic accent words" },
        { name: "Teal", hex: "#2D9093", use: "Lab Report button" },
        { name: "Sage", hex: "#BDCCAB", use: "Enquiry form panel" },
        { name: "Charcoal", hex: "#121B15", use: "Top bar and headings" },
      ],
      notes: [
        "Headings use a clean sans-serif, with a few words in an italic serif — ‘National Medical College’, ‘Shaping the Future of Healthcare’, ‘future career’ — to add warmth. Small uppercase section labels with a triangular marker (‘Healing Futures’, ‘Who we are’, ‘News and events’) keep long pages easy to scan.",
        "Information is grouped into rounded cards on light grey-green backgrounds: programme and service tags as dark pills, departments as icon tiles, and news as a featured story beside a list of notices with author and date.",
      ],
    },
    outcomes: [
      { value: "2", label: "Patient actions pinned in the header" },
      { value: "5", label: "Top-level menus for distinct audiences" },
      { value: "8", label: "Specialised departments with their own entry point" },
    ],
    gallery: [{
      kind: "dashboard",
      caption: "Full homepage walkthrough",
      wide: true,
      video: "/work/nmc-website-showcase.webm",
      poster: "/work/nmc.png",
    }],
    reflection:
      "For an institution that is both a hospital and a college, the key decision was what not to bury. Keeping emergency numbers and patient actions within reach on every page — with the depth of academic content one clear menu away — let both audiences feel the site was built for them.",
  },
  {
    slug: "galli-maps",
    title: "Galli Maps",
    category: "Product",
    years: "2024 — 2025",
    role: "UI/UX Designer",
    scope: ["Mobile app UI", "360° street view", "Contribution flow"],
    industry: ["Maps", "Navigation", "Local search"],
    team: "Product, design and engineering teams",
    summary:
      "A Nepali maps app with place search, 360° street-level imagery and a contributor flow that lets people add places and businesses.",
    headline: "Making local search, 360° views and map contributions feel effortless on a small screen",
    palette: { field: "#F28A62", ink: "#FFFFFF", accent: "#FF6A3D", soft: "#FFE0D2" },
    cover: "app",
    coverImage: "/work/galli-maps/site-poster.jpg",
    coverVideo: "/work/galli-maps-website-showcase.webm",
    banner: "/work/galli-maps/banner.webp",
    context: [
      "Galli Maps is a mapping and navigation platform built for Nepal — ‘galli’ is the Nepali word for a narrow lane or alley. Alongside place search and directions, it offers 360° street-level imagery and lets signed-in users add missing places and businesses to the map.",
      "I worked on the mobile app as a full-time UI/UX designer from August 2024 to May 2025, on screens including search, place details, the 360° view, sign-in and the contributor profile.",
    ],
    challenge: [
      "Many places in Nepal are easier to find by lane, tole and landmark than by a street number, so a search result has to give enough context — full address, distance and imagery — for someone to be confident it is the right place.",
      "At the same time, the map needed room to breathe. 360° imagery, category filters, place details and contribution tools all compete for a phone screen that is mostly map.",
    ],
    approach: [
      { title: "The map stays in charge", body: "Kept a floating search bar at the top and large round controls along the right edge — report an issue, 360° view and my location — so the map is never hidden behind panels." },
      { title: "360° one tap away", body: "Added a small street-level thumbnail and an orange field-of-view cone showing which way the image faces, so people can preview a place before opening the full 360° view." },
      { title: "Contributing that feels rewarding", body: "Kept sign-in to just a mobile number (+977), put Add Place and Add Business up front on the profile, and thanked contributors with a running count of their contributions." },
    ],
    visualSystem: {
      colors: [
        { name: "Orange", hex: "#ED6621", use: "Brand, primary buttons and the user’s location" },
        { name: "Peach", hex: "#F6B17B", use: "Gradients and soft highlights" },
        { name: "Pin red", hex: "#EA2442", use: "Place pins and labels" },
        { name: "Map", hex: "#F9F6F6", use: "Neutral, low-contrast basemap" },
        { name: "Ink", hex: "#2A2724", use: "Text and icons" },
      ],
      notes: [
        "The basemap is deliberately pale and warm, so pins, the location dot and the field-of-view cone stand out. Orange is saved for things you can act on — buttons, your position, contribution actions.",
        "A rounded sans-serif, large circular floating buttons and generous tap targets keep the app comfortable to use one-handed while walking, with labels in both English and Devanagari on the map.",
      ],
    },
    outcomes: [
      { value: "4", label: "Core flows: search, place details, 360° view, contributions" },
      { value: "3", label: "Floating map controls: report, 360°, locate" },
      { value: "2", label: "Ways to contribute: Add Place and Add Business" },
    ],
    gallery: [{
      kind: "app",
      caption: "Live session on the Galli Maps web map: house-number lookup, search and directions",
      wide: true,
      video: "/work/galli-maps-showcase.webm",
      poster: "/work/galli-maps/poster.jpg",
    }],
    mobileApp: {
      intro:
        "The mobile app follows the same path in fewer taps: sign in with a phone number, land on your live location, and get from a tapped place or a typed house number to the full address in one sheet.",
      mockup: "/work/galli-maps/app-mockup.webp",
      video: "/work/galli-maps-app-showcase.webm",
      poster: "/work/galli-maps/app-poster.jpg",
      caption: "Walkthrough of the mobile app: sign in, find yourself, tap a place, then search a house number",
      screens: [
        { src: "/work/galli-maps/screens/splash.webp", title: "Splash", caption: "The Galli Maps mark over a faint street pattern while the map loads." },
        { src: "/work/galli-maps/screens/login.webp", title: "Sign in", caption: "One field for a +977 mobile number and a single Confirm button." },
        { src: "/work/galli-maps/screens/map.webp", title: "Map home", caption: "Search, quick categories, your heading cone and the floating controls." },
        { src: "/work/galli-maps/screens/place.webp", title: "Place sheet", caption: "Tapping a place opens Directions, Save, Share and Report." },
        { src: "/work/galli-maps/screens/address.webp", title: "House number", caption: "A searched house number shows the address, Kataho code, ward and plot." },
      ],
    },
    reflection:
      "On a map, every element competes with the map itself. Keeping the basemap quiet, the controls floating at the edges and orange reserved for what you can tap made the screens feel calm, even with search, 360° imagery and contributions all in one place.",
  },
  {
    slug: "fabulash",
    title: "Fabulash",
    category: "Brand",
    years: "2024",
    role: "UI/UX and Web Designer",
    scope: ["E-commerce website", "Visual direction", "Responsive UI"],
    industry: ["Beauty", "E-commerce"],
    team: "Designer with business stakeholders",
    summary:
      "An online shop and salon website for Fabulash Lashes and Nails in Kathmandu — selling lash products and presenting the salon’s services in one place.",
    headline: "One elegant website for a lash shop and a beauty salon",
    palette: { field: "#F4EBDD", ink: "#3A3028", accent: "#C6A45E", soft: "#DED1BD" },
    cover: "poster",
    coverImage: "/work/fabulash.png",
    coverVideo: "/work/fabulash-interactive-showcase.webm",
    banner: "/work/fabulash/banner.webp",
    context: [
      "Fabulash Lashes and Nails is a brand of Glam Lab Pvt. Ltd., a beauty salon in Mid-Baneshwor, Kathmandu, known for eyelash extensions and nail work. Alongside the salon, Fabulash sells its own lash products — bonders, primers, removers, lash trays and tweezers — to customers and lash technicians.",
      "The website needed to do two jobs at once: work as an online shop for those products, and introduce the salon’s services and courses to people looking for a lash or nail appointment.",
    ],
    challenge: [
      "A shop and a salon pull a website in different directions. Shoppers want products, prices and categories; salon clients want to see results, read reviews and get in touch. Put together carelessly, the page would feel like two websites stitched into one.",
      "The brand also had to feel premium. Lash products are small, white and minimal, so the design needed to let them look elegant on screen while keeping prices and categories easy to read.",
    ],
    approach: [
      { title: "Shop first, salon second", body: "Ordered the homepage like a store visit: an offer and hero up front, the full product collection next, then the salon’s story, services, results and contact details." },
      { title: "Let the products breathe", body: "Used a near-white page, generous spacing and square product tiles on soft grey, so small white bottles and gold tweezers stand out on their own." },
      { title: "Gold, used sparingly", body: "Kept the palette to black, off-white and cream, and saved the brand gold for a few key words and the active navigation item, so it always reads as an accent." },
    ],
    visualSystem: {
      colors: [
        { name: "Ink", hex: "#12130F", use: "Promo bar, buttons, active tabs and headings" },
        { name: "Gold", hex: "#B89010", use: "Accent words in headlines and the active navigation item" },
        { name: "Cream", hex: "#F6F4E7", use: "Salon introduction and inquiry sections" },
        { name: "Paper", hex: "#FBFEFB", use: "Page background" },
        { name: "Sale red", hex: "#D10A06", use: "Discount badges only" },
      ],
      notes: [
        "A modern geometric sans-serif is used for headings and body text, while the script Fabulash logotype adds the handwritten, feminine touch, so the rest of the type can stay clean and legible.",
        "Fine, hand-drawn line illustrations of faces and flowers appear in the background of a few sections, giving the page a boutique feel without competing with the product photos.",
      ],
    },
    outcomes: [
      { value: "4", label: "Product categories in the shop" },
      { value: "4", label: "Salon service lines presented" },
      { value: "1", label: "Inquiry form beside a live map" },
    ],
    gallery: [{
      kind: "poster",
      caption: "Full homepage walkthrough",
      wide: true,
      video: "/work/fabulash-interactive-showcase.webm",
      poster: "/work/fabulash.png",
    }],
    reflection:
      "Combining a shop and a salon worked because the page follows one path — buy, then discover, then get in touch — and because the brand gold was used sparingly. The fewer places it appeared, the more premium it felt.",
  },
  {
    slug: "cmst",
    hidden: true,
    title: "CMST",
    category: "Product",
    years: "2024",
    role: "Lead UI/UX Designer",
    scope: ["Marketing website", "Landing and inner pages", "Front-end development"],
    industry: ["Education consultancy", "SaaS"],
    team: "Product manager and development team at Susankya Tech",
    summary:
      "The website for CMST, a consultancy management system by Susankya — designed to explain a broad back-office product simply and turn interested consultancies into sign-ups and demo requests.",
    headline: "Making a back-office product easy to understand at a glance",
    palette: { field: "#E3E7E8", ink: "#1A282B", accent: "#4E777C", soft: "#C7D2D4" },
    cover: "dashboard",
    coverImage: "/work/cmst.png",
    coverVideo: "/work/cmst-showcase.webm",
    banner: "/work/cmst/banner.webp",
    context: [
      "CMST (Consultancy Management System) is a web portal built by Susankya Tech for educational consultancies — the agencies that help students apply to study abroad. It brings student applications, documents, courses and colleges, classes and branch offices into one system. I worked on CMST as lead designer, acting as the product manager’s first point of contact for requirements and helping turn the designs into front-end code.",
      "Alongside the product, CMST needed a public website that could introduce it to consultancy owners, explain what it does, and give them an easy way to get started, request a demo or talk to the team.",
    ],
    challenge: [
      "Consultancy management software is hard to show: its value is organised data and saved time, not a single eye-catching feature. The site had to make a broad product feel simple and approachable to owners used to juggling student data across files and spreadsheets.",
      "It also had to build trust quickly — showing that real consultancies already use CMST — and offer clear routes to the right people, since sales, training and support, and renewals are handled by different teams.",
    ],
    approach: [
      { title: "Show the product early", body: "Placed a full dashboard preview directly under the hero headline, so visitors understand CMST is a working platform before they read any feature copy." },
      { title: "Benefits before features", body: "Opened with three plain-language benefits — effortless organisation, seamless student tracking and efficient communication — and only then walked through specific modules." },
      { title: "A calm, consistent system", body: "Used one green for every action, amber for small section labels and a soft mist background with gentle mint and peach arcs, so long pages stay light and easy to scan." },
    ],
    visualSystem: {
      colors: [
        { name: "Green", hex: "#08A642", use: "Buttons and every primary action" },
        { name: "Amber", hex: "#F6A723", use: "Small section labels above headings" },
        { name: "Ink", hex: "#1C2A24", use: "Headings" },
        { name: "Slate", hex: "#68716D", use: "Body text" },
        { name: "Mist", hex: "#F3F9FB", use: "Hero and section backgrounds" },
        { name: "Mint", hex: "#CDECDC", use: "Decorative arcs and highlights" },
      ],
      notes: [
        "Headings use a geometric sans-serif with tight letter-spacing for a confident, modern tone, while body copy sits in a softer grey for comfortable reading on long pages.",
        "A hand-drawn circle and ‘Seamless’ tag in the hero, and soft peach and mint arcs on page headers, add warmth to an otherwise clean, product-focused layout.",
      ],
    },
    outcomes: [
      { value: "1", label: "Green reserved for every primary action" },
      { value: "4", label: "Enquiry routes: general, support, sales, renewals" },
      { value: "4", label: "Offices presented across four countries" },
    ],
    gallery: [{
      kind: "dashboard",
      caption: "Walkthrough: Home, Blog and Contact pages",
      wide: true,
      video: "/work/cmst-showcase.webm",
      poster: "/work/cmst.png",
    }],
    reflection:
      "For a product like CMST, the website’s job is to make a complex system feel simple and trustworthy. Showing the product early, leading with benefits and keeping one clear action throughout did more than any amount of feature copy.",
  },
  {
    slug: "maria-montessori-school",
    title: "Maria Montessori School",
    category: "Brand",
    years: "2024",
    role: "UI/UX and Web Designer",
    scope: ["Landing page design", "Visual direction", "Responsive UI"],
    industry: ["Education", "Early childhood"],
    team: "Designer with school stakeholders",
    summary:
      "A warm, playful website for a Montessori preschool in Tokha, Kathmandu — designed to reassure parents quickly and lead them to an admissions enquiry.",
    headline: "A school website that feels like the school, and still answers every parent’s first questions",
    palette: { field: "#EEE7DE", ink: "#2C302D", accent: "#A86F58", soft: "#D7CCBF" },
    cover: "identity",
    coverImage: "/work/maria-montessori.png",
    coverVideo: "/work/maria-montessori-showcase.webm",
    banner: "/work/maria-montessori/banner.webp",
    context: [
      "Maria Montessori School is a Montessori preschool in Tokha, Kathmandu, open from 6:00 AM to 5:00 PM. Much of its day-to-day life — art sessions, festivals, cultural dress days, Constitution Day drawings — was already being shared through social media, but there was no single place that introduced the school and explained how to enrol.",
      "The website needed to act as a first introduction for parents comparing preschools nearby: show the real children and classrooms, explain the Montessori approach in plain language, and make getting in touch about admissions effortless.",
    ],
    challenge: [
      "Parents choosing a preschool are deciding who will care for their child every day. The site had to feel joyful and child-friendly without looking like a toy, while still giving practical answers — hours, location, fees, food and activities — at a glance.",
      "It also had to work just as well on a phone, since many parents would arrive from a social media link, so the key facts and the way to contact the school needed to be reachable within a few scrolls.",
    ],
    approach: [
      { title: "Real children, first", body: "Opened with a full-width photo of the school’s own students holding their Constitution Day drawings, so parents see the actual classroom and children before reading a single word." },
      { title: "Plain-language answers", body: "Turned the questions parents usually ask — timings, fees, lunch, activities, curriculum — into short, scannable points instead of long paragraphs." },
      { title: "One clear next step", body: "Kept a single, consistent action — Contact — in the header and repeated it at the end of the page with an admissions prompt, so the route to enrolling is never ambiguous." },
    ],
    visualSystem: {
      colors: [
        { name: "Purple", hex: "#9F49D0", use: "Introduction band, section labels, carousel controls" },
        { name: "Green", hex: "#24A484", use: "‘Why choose us’ band and supporting figures" },
        { name: "Yellow", hex: "#F6D04C", use: "Admissions band, footer and doodles" },
        { name: "Red", hex: "#D70B16", use: "Contact buttons only, so the action always stands out" },
        { name: "Blush", hex: "#FCEFEF", use: "Top bar and gallery background" },
        { name: "Ink", hex: "#242628", use: "Headings and body text" },
      ],
      notes: [
        "Headings use a rounded, friendly display typeface paired with a clean sans-serif for body copy, so the page feels playful while longer paragraphs stay easy to read.",
        "Cloud shapes, wavy section edges and light hand-drawn doodles — a rocket, a moon, looping arrows — tie the sections together and nod to children’s drawings, without competing with the photos or the information.",
      ],
    },
    outcomes: [
      { value: "7", label: "Sections on one scrolling homepage" },
      { value: "6", label: "Parent questions answered up front" },
      { value: "1", label: "Consistent call to action: Contact" },
    ],
    gallery: [{
      kind: "identity",
      caption: "Full homepage walkthrough",
      wide: true,
      video: "/work/maria-montessori-showcase.webm",
      poster: "/work/maria-montessori.png",
    }],
    reflection:
      "For a preschool, trust comes from seeing the real children and getting straight answers. Letting the school’s own photos and practical facts lead — with the playful shapes in a supporting role — made the site feel warm without losing credibility.",
  },
];

export const expertise = [
  {
    title: "UI/UX design",
    body: "User-centred interfaces from first flows and wireframes through polished product screens.",
    items: ["User flows", "Wireframing", "Interaction design", "Usability"],
  },
  {
    title: "Product design",
    body: "Digital products that balance business goals, technical constraints and real user needs.",
    items: ["Mobile apps", "Web platforms", "Prototyping", "Design systems"],
  },
  {
    title: "Visual design",
    body: "Clear, cohesive visual direction for websites and digital products.",
    items: ["Typography", "Layout", "Colour", "Responsive UI"],
  },
  {
    title: "AI-assisted development",
    body: "I use AI as part of a clear, considered development workflow—from exploration and prototyping to implementation.",
    items: ["GitHub Copilot", "Claude", "Cursor", "Agentic workflows"],
  },
];

export type ExperienceItem = {
  years: string;
  role: string;
  company: string;
  type: "Full-time" | "Internship";
  place?: string;
  summary?: string;
};

export const experience: ExperienceItem[] = [
  {
    years: "May 2025 — Now",
    role: "UI/UX Designer",
    company: "Yirifi.ai",
    type: "Full-time",
    place: "Singapore · Remote",
    summary:
      "Lead designer for an AI-driven digital asset intelligence and compliance platform, turning risk analytics, regulatory data and AI tools into clear dashboards for financial and Web3 professionals.",
  },
  {
    years: "Aug 2024 — May 2025",
    role: "UI/UX Designer",
    company: "Galli Maps",
    type: "Full-time",
    place: "Bagmati, Nepal",
    summary: "Redesigned the Galli Maps app, making its UI/UX more intuitive, user-friendly and seamless.",
  },
  {
    years: "May 2022 — Jul 2024",
    role: "Associate UI/UX Designer",
    company: "Susankya Tech",
    type: "Full-time",
    summary:
      "Designed the LiveGuru eLearning app and led design for CMST, a consultancy management portal. Worked with product managers on requirements and built designs in front-end code.",
  },
  {
    years: "Jan 2022 — Apr 2022",
    role: "Python Django Intern",
    company: "InfoDevelopers Pvt. Ltd.",
    type: "Internship",
    place: "Sanepa, Lalitpur",
  },
  {
    years: "May 2018 — Jul 2018",
    role: "Web Design Intern",
    company: "Shree R.S Engineering Solution",
    type: "Internship",
    place: "Naxal, Kathmandu",
  },
];

export const education = [
  { years: "Present", degree: "MCS", school: "Lincoln University College", place: "Nepal" },
];

export const about = {
  paragraphs: [
    "I’m Sujata Bajracharya, a UI/UX and front-end designer based in Lalitpur, Nepal.",
    "I design digital experiences at the intersection of aesthetics and functionality, turning complex ideas into interfaces that feel clear, useful and human.",
    "I’m currently working with Yirifi.ai and continue to explore product design, visual systems and front-end implementation.",
  ],
  principles: [
    { title: "User-centred decisions", body: "Start with the real need, then shape the clearest path through the interface." },
    { title: "Clarity over decoration", body: "Use hierarchy, language and motion to make the experience easier—not noisier." },
    { title: "Design through implementation", body: "Treat the interface and its build as one system, from responsive layout to final details." },
  ],
  recognition: [
    { year: "2025", title: "UI/UX and digital product work — Yirifi" },
    { year: "2024", title: "Selected web and product projects — Nepal" },
  ],
};

/** Projects shown on the site; hidden ones are skipped everywhere. */
export const projects = allProjects.filter((p) => !p.hidden);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
