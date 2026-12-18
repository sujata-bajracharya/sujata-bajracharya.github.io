/**
 * Personal portfolio data. Update this file to change the identity,
 * project index and case-study content.
 */

export const site = {
  name: "Sujata Bajracharya",
  shortName: "SB",
  role: "UI/UX Designer",
  url: "https://sujata.framer.website",
  email: "sujatavajracharya@gmail.com",
  location: "Lalitpur, Nepal",
  timeZone: "Asia/Kathmandu",
  availability: "Open to product design opportunities",
  description:
    "Sujata Bajracharya is a UI/UX and front-end designer in Lalitpur, Nepal, creating thoughtful, user-centred digital experiences.",
  intro: {
    headline: "I bridge aesthetics and functionality to create digital experiences that engage, inspire and convert.",
    bio: "UI/UX and front-end designer based in Lalitpur, Nepal. Currently working at",
    company: { name: "Yirifi.ai", url: "https://www.yirifi.ai/" },
    bioEnd: "and building practical, user-centred products.",
  },
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sujata-bajracharya/" },
    { label: "Figma", href: "https://www.figma.com/design/fCae5qLcqebAJSm969NpYF/Designs---Sujata" },
    { label: "Portfolio", href: "https://sujata.framer.website/" },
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
  context: string[];
  challenge: string[];
  approach: { title: string; body: string }[];
  outcomes: { value: string; label: string }[];
  gallery: { kind: ArtKind; caption: string; wide?: boolean; video?: string; poster?: string }[];
  reflection: string;
};

export const projects: Project[] = [
  {
    slug: "yirifi",
    title: "Yirifi",
    category: "Product",
    years: "2025",
    role: "UI/UX Designer",
    scope: ["Product design", "UI/UX", "Interaction design"],
    industry: ["Digital product"],
    team: "Product and engineering team",
    summary: "A 2025 digital product designed around clear, approachable user experiences.",
    headline: "Designing a focused digital experience around real user needs",
    palette: { field: "#ECE7DC", ink: "#25211B", accent: "#B9825D", soft: "#D9D1C2" },
    cover: "app",
    coverImage: "/work/yirifi-site.png",
    coverVideo: "/work/yirifi-website-showcase.webm",
    context: ["Yirifi is a recent product design work from 2025, where the visual system and interface needed to feel clear, current and easy to use."],
    challenge: ["Create an interface that communicates the product quickly while keeping the journey approachable and consistent."],
    approach: [
      { title: "Clarity first", body: "Prioritised straightforward hierarchy, concise language and interfaces that make the next action obvious." },
      { title: "System-led UI", body: "Used repeatable components and visual patterns to keep the product coherent across screens." },
    ],
    outcomes: [
      { value: "2025", label: "Project year" },
      { value: "UI/UX", label: "Primary discipline" },
      { value: "Digital", label: "Product format" },
    ],
    gallery: [
      {
        kind: "app",
        caption: "Yirifi platform experience",
        wide: true,
        video: "/work/yirifi-app-showcase.webm",
        poster: "/work/yirifi-site.png",
      },
    ],
    reflection: "The work reinforced the value of making interfaces feel obvious without making them feel generic.",
  },
  {
    slug: "nmc",
    title: "NMC",
    category: "Product",
    years: "2024",
    role: "UI/UX Designer",
    scope: ["Interface design", "User experience", "Visual design"],
    industry: ["Digital services"],
    team: "Design and stakeholder collaboration",
    summary: "A 2024 interface project shaped around usability, visual hierarchy and a consistent digital experience.",
    headline: "A clear, consistent interface for a digital service",
    palette: { field: "#E7E8E5", ink: "#1E2A28", accent: "#657D78", soft: "#CDD5D2" },
    cover: "dashboard",
    coverImage: "/work/nmc.png",
    coverVideo: "/work/nmc-website-showcase.webm",
    context: ["NMC was part of the recent portfolio work completed in 2024, with emphasis on a polished interface and practical user flow."],
    challenge: ["Balance a structured information experience with a friendly, accessible visual identity."],
    approach: [
      { title: "Information hierarchy", body: "Organised content and actions so important information can be found quickly." },
      { title: "Visual consistency", body: "Applied a restrained component system to support a reliable experience across states." },
    ],
    outcomes: [
      { value: "2024", label: "Project year" },
      { value: "UI/UX", label: "Design focus" },
      { value: "Digital", label: "Interface format" },
    ],
    gallery: [{ kind: "dashboard", caption: "NMC interface overview", wide: true }],
    reflection: "Clear hierarchy and consistent patterns proved more useful than adding visual complexity.",
  },
  {
    slug: "galli-maps",
    title: "Galli Maps",
    category: "Product",
    years: "2024",
    role: "UI/UX Designer",
    scope: ["Mobile UI", "User experience", "Prototyping"],
    industry: ["Maps", "Navigation"],
    team: "Product, design and engineering",
    summary: "A live mapping and navigation product designed to help people discover and navigate places.",
    headline: "Discovering places through a simple, useful map experience",
    palette: { field: "#F28A62", ink: "#FFFFFF", accent: "#FF6A3D", soft: "#FFE0D2" },
    cover: "app",
    coverImage: "/work/galli-maps.png",
    context: ["Galli Maps is a live mapping product based in Nepal. The interface presents search, map discovery and location information for everyday navigation."],
    challenge: ["Make location-based actions feel immediate and understandable while presenting a dense map and information-rich places."],
    approach: [
      { title: "Search-led journey", body: "Designed the search and discovery experience around quickly finding a place or destination." },
      { title: "Mobile-first layouts", body: "Focused on compact mobile layouts where map context and actions remain easy to reach." },
    ],
    outcomes: [
      { value: "Live", label: "Product status" },
      { value: "Mobile", label: "Primary experience" },
      { value: "2024", label: "Portfolio work" },
    ],
    gallery: [{ kind: "app", caption: "Galli Maps mobile interface", wide: true }],
    reflection: "For location products, the strongest design is often the one that makes the user feel oriented first.",
  },
  {
    slug: "fabulash",
    title: "Fabulash",
    category: "Brand",
    years: "2024",
    role: "UI/UX and Web Designer",
    scope: ["Website design", "E-commerce UI", "Visual identity"],
    industry: ["Beauty", "E-commerce"],
    team: "Design and client collaboration",
    summary: "A live beauty and lash services website with an elegant, conversion-focused shopping experience.",
    headline: "An elegant beauty website built around services and products",
    palette: { field: "#F4EBDD", ink: "#3A3028", accent: "#C6A45E", soft: "#DED1BD" },
    cover: "poster",
    coverImage: "/work/fabulash.png",
    context: ["Fabulash is a live beauty brand offering lash and nail services, with a website that introduces services and brings customers into the booking journey."],
    challenge: ["Present beauty services and products elegantly while keeping service details and calls to action easy to scan."],
    approach: [
      { title: "Elegant visual direction", body: "Built the interface around premium typography, warm neutrals and expressive beauty imagery." },
      { title: "Service clarity", body: "Organised lash, nail and maintenance information so visitors can quickly understand what is available." },
    ],
    outcomes: [
      { value: "Live", label: "Website status" },
      { value: "Beauty", label: "Industry" },
      { value: "2024", label: "Project year" },
    ],
    gallery: [{ kind: "poster", caption: "Fabulash website and service presentation", wide: true }],
    reflection: "The project showed how brand expression and a clear booking journey can support each other.",
  },
  {
    slug: "cmst",
    title: "CMST",
    category: "Product",
    years: "2024",
    role: "UI/UX Designer",
    scope: ["Web interface", "UI design", "User experience"],
    industry: ["Digital platform"],
    team: "Design and stakeholder collaboration",
    summary: "A 2024 web interface project focused on clarity, structure and an accessible digital experience.",
    headline: "Creating structure and clarity across a digital platform",
    palette: { field: "#E3E7E8", ink: "#1A282B", accent: "#4E777C", soft: "#C7D2D4" },
    cover: "dashboard",
    coverImage: "/work/cmst.png",
    context: ["CMST was a 2024 digital interface project in the portfolio, developed around clear information architecture and a consistent visual system."],
    challenge: ["Make a structured platform feel approachable while supporting users with different levels of familiarity."],
    approach: [
      { title: "Structured navigation", body: "Created predictable navigation and layout patterns to help users move through the platform." },
      { title: "Readable interface", body: "Used clear typography and spacing to make dense content easier to scan." },
    ],
    outcomes: [
      { value: "2024", label: "Project year" },
      { value: "Web", label: "Platform" },
      { value: "UI/UX", label: "Design focus" },
    ],
    gallery: [{ kind: "dashboard", caption: "CMST web interface", wide: true }],
    reflection: "A strong structure gave the interface room to be both calm and useful.",
  },
  {
    slug: "maria-montessori-school",
    title: "Maria Montessori School",
    category: "Brand",
    years: "2024",
    role: "UI/UX and Web Designer",
    scope: ["School website", "Visual design", "Responsive UI"],
    industry: ["Education"],
    team: "Design and school stakeholder collaboration",
    summary: "A 2024 school website designed to communicate programmes and create confidence for parents and students.",
    headline: "A warm, clear digital presence for an educational community",
    palette: { field: "#EEE7DE", ink: "#2C302D", accent: "#A86F58", soft: "#D7CCBF" },
    cover: "identity",
    coverImage: "/work/maria-montessori.png",
    context: ["Maria Montessori School needed a welcoming digital presence that could introduce the school and present its educational offering clearly."],
    challenge: ["Create a website that felt warm and trustworthy while making school information easy for families to find."],
    approach: [
      { title: "Friendly visual language", body: "Used welcoming imagery and warm colours without losing the structure of an institutional website." },
      { title: "Parent-focused information", body: "Organised key details around the questions families are likely to ask before making contact." },
    ],
    outcomes: [
      { value: "2024", label: "Project year" },
      { value: "Education", label: "Industry" },
      { value: "Responsive", label: "Experience" },
    ],
    gallery: [{ kind: "identity", caption: "Maria Montessori School website", wide: true }],
    reflection: "The project was most effective when the visual warmth made the institution feel approachable rather than informal.",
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
    title: "Front-end",
    body: "I connect design decisions to implementation and build responsive, thoughtful interfaces.",
    items: ["HTML & CSS", "React", "Next.js", "Figma to code"],
  },
];

export const experience = [
  { years: "2025 — Now", role: "UI/UX Designer", company: "Yirifi.ai", place: "Singapore" },
  { years: "2024", role: "UI/UX Designer", company: "Galli Maps", place: "Nepal" },
  { years: "Present", role: "MCS Student", company: "Lincoln University College", place: "Nepal" },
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

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
