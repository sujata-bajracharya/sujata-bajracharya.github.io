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
    scope: ["Product design", "Web app", "Interaction design"],
    industry: ["AI", "Compliance", "Fintech"],
    team: "Collaborative product and engineering team",
    summary: "A clear, responsive interface for digital-asset compliance, risk intelligence and AI-assisted workflows.",
    headline: "Making complex compliance information easier to understand and act on",
    palette: { field: "#ECE7DC", ink: "#25211B", accent: "#B9825D", soft: "#D9D1C2" },
    cover: "app",
    coverImage: "/work/yirifi-site.png",
    coverVideo: "/work/yirifi-website-showcase.webm",
    context: ["Yirifi is an AI-powered compliance platform for the digital-asset industry. The product brings regulations, risk data, vendors and specialist AI agents into one workspace."],
    challenge: ["The information is dense and highly specialised. The interface needed to feel credible and structured without making routine research and risk review feel intimidating."],
    approach: [
      { title: "A hierarchy for complex work", body: "Grouped regulatory, risk and vendor content into clear product areas, with consistent navigation and familiar patterns across modules." },
      { title: "Design for fast decisions", body: "Used concise labels, visual status cues and scannable data views so important information is easy to locate and compare." },
      { title: "A consistent product system", body: "Applied a reusable component approach across the marketing site and product interface to keep the experience coherent." },
    ],
    outcomes: [
      { value: "2025", label: "Project year" },
      { value: "Web", label: "Platform" },
      { value: "B2B", label: "Product type" },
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
    reflection: "The strongest design choice was reducing visual noise. A disciplined hierarchy made a complex platform feel more calm, credible and usable.",
  },
  {
    slug: "nmc",
    title: "NMC",
    category: "Product",
    years: "2024",
    role: "UI/UX Designer",
    scope: ["Website design", "UI/UX", "Responsive design"],
    industry: ["Education", "Public sector"],
    team: "Designer with client stakeholders",
    summary: "A responsive institutional website designed to present information clearly and make the next step easy to find.",
    headline: "Turning institutional information into a clear, welcoming website",
    palette: { field: "#E7E8E5", ink: "#1E2A28", accent: "#657D78", soft: "#CDD5D2" },
    cover: "dashboard",
    coverImage: "/work/nmc.png",
    coverVideo: "/work/nmc-website-showcase.webm",
    context: ["NMC’s website needed to organise a broad range of institutional information while remaining accessible across desktop and mobile devices."],
    challenge: ["The existing content covered many audiences and information types. The main task was to establish a clearer hierarchy without oversimplifying the organisation’s work."],
    approach: [
      { title: "Organise around user intent", body: "Structured the navigation and page hierarchy around the information visitors were most likely to need." },
      { title: "Make key actions visible", body: "Placed important links and calls to action close to supporting content, without interrupting the overall reading flow." },
      { title: "Build responsively", body: "Designed layouts that retain hierarchy and readability from large desktop screens to small mobile displays." },
    ],
    outcomes: [
      { value: "2024", label: "Project year" },
      { value: "Responsive", label: "Experience" },
      { value: "Institutional", label: "Website type" },
    ],
    gallery: [{
      kind: "dashboard",
      caption: "NMC website showcase",
      wide: true,
      video: "/work/nmc-website-showcase.webm",
      poster: "/work/nmc.png",
    }],
    reflection: "The project demonstrated that better information architecture often has more impact than adding another visual feature.",
  },
  {
    slug: "galli-maps",
    title: "Galli Maps",
    category: "Product",
    years: "2024",
    role: "UI/UX Designer",
    scope: ["Mobile UI", "User experience", "Location discovery"],
    industry: ["Maps", "Navigation"],
    team: "Product, design and engineering teams",
    summary: "A location-focused interface for searching places and navigating everyday routes across Nepal.",
    headline: "Making local search and navigation feel immediately understandable",
    palette: { field: "#F28A62", ink: "#FFFFFF", accent: "#FF6A3D", soft: "#FFE0D2" },
    cover: "app",
    coverImage: "/work/galli-maps.png",
    coverVideo: "/work/galli-maps-showcase.webm",
    context: ["Galli Maps provides local search and mapping features for people navigating Nepal. The product brings places, routes and location information into a mobile-first experience."],
    challenge: ["Map and place data can make an interface feel crowded. The challenge was to keep essential search and navigation actions clear while preserving useful spatial context."],
    approach: [
      { title: "Search before complexity", body: "Prioritised place search and destination entry so users can start their journey quickly." },
      { title: "Keep navigation close", body: "Placed route, direction and location controls where they remain visible without covering the map." },
      { title: "Design for real use", body: "Used compact mobile layouts and clear hierarchy for one-handed, on-the-go interaction." },
    ],
    outcomes: [
      { value: "Live", label: "Product status" },
      { value: "Mobile", label: "Primary experience" },
      { value: "2024", label: "Portfolio work" },
    ],
    gallery: [{
      kind: "app",
      caption: "Galli Maps interface showcase",
      wide: true,
      video: "/work/galli-maps-showcase.webm",
      poster: "/work/galli-maps.png",
    }],
    reflection: "For map products, orienting the user is the core interaction. Every screen should answer where I am, where I can go and how to get there.",
  },
  {
    slug: "fabulash",
    title: "Fabulash",
    category: "Brand",
    years: "2024",
    role: "UI/UX and Web Designer",
    scope: ["Website design", "Booking experience", "Visual direction"],
    industry: ["Beauty", "E-commerce"],
    team: "Designer with business stakeholders",
    summary: "A polished beauty website that presents services clearly and guides visitors toward booking.",
    headline: "Turning a beauty service offering into a clear, approachable online experience",
    palette: { field: "#F4EBDD", ink: "#3A3028", accent: "#C6A45E", soft: "#DED1BD" },
    cover: "poster",
    coverImage: "/work/fabulash.png",
    coverVideo: "/work/fabulash-interactive-showcase.webm",
    context: ["Fabulash offers professional beauty, lash and nail services. The website needed to communicate service quality while helping visitors choose and enquire about treatments."],
    challenge: ["Beauty websites often rely on attractive imagery but leave service details difficult to compare. The layout needed to balance visual appeal with practical decision-making."],
    approach: [
      { title: "Lead with the experience", body: "Used imagery and an elegant visual hierarchy to create trust without letting decoration dominate the page." },
      { title: "Make services easy to compare", body: "Grouped treatments and key details into a consistent structure, with clear next steps for enquiries or bookings." },
      { title: "Carry the brand through the flow", body: "Kept typography, spacing and calls to action consistent across the homepage and service sections." },
    ],
    outcomes: [
      { value: "Live", label: "Website" },
      { value: "Responsive", label: "Experience" },
      { value: "Beauty", label: "Industry" },
    ],
    gallery: [{
      kind: "poster",
      caption: "Fabulash website and interactive service presentation",
      wide: true,
      video: "/work/fabulash-interactive-showcase.webm",
      poster: "/work/fabulash.png",
    }],
    reflection: "The result works when the brand feels distinctive but the service details and next action remain immediately clear.",
  },
  {
    slug: "cmst",
    title: "CMST",
    category: "Product",
    years: "2024",
    role: "UI/UX Designer",
    scope: ["Web interface", "UI/UX", "Information design"],
    industry: ["Education", "Public information"],
    team: "Designer with client stakeholders",
    summary: "A structured web interface for presenting organisational information in a clear and accessible way.",
    headline: "Helping a complex information site feel orderly and easy to navigate",
    palette: { field: "#E3E7E8", ink: "#1A282B", accent: "#4E777C", soft: "#C7D2D4" },
    cover: "dashboard",
    coverImage: "/work/cmst.png",
    coverVideo: "/work/cmst-showcase.webm",
    context: ["CMST required a website that could introduce the organisation, present programmes and help visitors find relevant information without navigating dense page structures."],
    challenge: ["The content served several audiences at once. The interface needed a clear hierarchy while still keeping supporting details easy to discover."],
    approach: [
      { title: "Define the main routes", body: "Grouped common questions and primary destinations into a predictable navigation system." },
      { title: "Use consistent page patterns", body: "Applied repeatable layouts for programme, organisation and supporting information." },
      { title: "Keep content readable", body: "Used clear spacing, hierarchy and links to support quick scanning and deeper reading." },
    ],
    outcomes: [
      { value: "2024", label: "Project year" },
      { value: "Responsive", label: "Experience" },
      { value: "Institutional", label: "Website type" },
    ],
    gallery: [{
      kind: "dashboard",
      caption: "CMST website showcase",
      wide: true,
      video: "/work/cmst-showcase.webm",
      poster: "/work/cmst.png",
    }],
    reflection: "Good public-facing information design is less about making every detail visible and more about making the right route obvious.",
  },
  {
    slug: "maria-montessori-school",
    title: "Maria Montessori School",
    category: "Brand",
    years: "2024",
    role: "UI/UX and Web Designer",
    scope: ["School website", "Visual direction", "Responsive UI"],
    industry: ["Education"],
    team: "Designer with school stakeholders",
    summary: "A warm, structured school website that helps families understand the curriculum and take the next step.",
    headline: "Building trust through a clearer school website",
    palette: { field: "#EEE7DE", ink: "#2C302D", accent: "#A86F58", soft: "#D7CCBF" },
    cover: "identity",
    coverImage: "/work/maria-montessori.png",
    coverVideo: "/work/maria-montessori-showcase.webm",
    context: ["Maria Montessori School needed a digital presence that could introduce the school, explain its approach and support families researching admissions."],
    challenge: ["The experience had to feel welcoming for parents while remaining clear, structured and credible about the school’s programmes."],
    approach: [
      { title: "Lead with reassurance", body: "Used approachable imagery and language to show the character of the school before moving into programme details." },
      { title: "Answer parent questions", body: "Organised admissions, curriculum and school information around the decisions families commonly need to make." },
      { title: "Maintain a calm system", body: "Kept layouts consistent across pages so the warmer visual direction stayed clear and dependable." },
    ],
    outcomes: [
      { value: "2024", label: "Project year" },
      { value: "Education", label: "Industry" },
      { value: "Admissions", label: "Primary focus" },
    ],
    gallery: [{
      kind: "identity",
      caption: "Maria Montessori School website showcase",
      wide: true,
      video: "/work/maria-montessori-showcase.webm",
      poster: "/work/maria-montessori.png",
    }],
    reflection: "The design had to create confidence, not just attention. Clear information and consistent structure made the warmer visual direction more credible.",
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

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
