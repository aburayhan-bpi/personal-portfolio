export type PortfolioNavItem = {
  label: string;
  href: string;
  active?: boolean;
};

export type PortfolioService = {
  title: string;
  icon: "layout" | "wireframe" | "research" | "system" | "refresh" | "tools";
  items: string[];
};

export type PortfolioSocial = {
  label: string;
  href: string;
  icon: "behance" | "dribbble" | "linkedin" | "facebook" | "figma" | "instagram";
};

export type PortfolioStat = {
  value: string;
  label: string;
};

export type PortfolioProject = {
  title: string;
  description: string;
  image: string;
  gradient: string;
  category: string;
};

export type PortfolioFaq = {
  question: string;
  answer: string;
};

export const portfolioTheme = {
  accent: "#ef4502",
  background: "#050505",
  heroImage: "/hero image.png",
  grid: 1240,
};

export const navItems: PortfolioNavItem[] = [
  { label: "Services", href: "#services", active: true },
  { label: "About me", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Faq", href: "#faq" },
  { label: "Contact me", href: "#contact" },
];

export const services: PortfolioService[] = [
  {
    title: "UI/UX Design",
    icon: "layout",
    items: ["Website", "Mobile App", "Dashboard", "SaaS Product Design"],
  },
  {
    title: "Wireframe & Prototype",
    icon: "wireframe",
    items: ["Lo-fi Wireframe", "Interactive Prototype", "User Flow", "Testing"],
  },
  {
    title: "UX Research",
    icon: "research",
    items: ["User Interview", "Problem Framing", "Persona", "Usability Testing"],
  },
  {
    title: "Design System",
    icon: "system",
    items: ["Design System", "Component Library", "Token Setup", "Style Guide"],
  },
  {
    title: "Redesign & Improvement",
    icon: "refresh",
    items: ["UX Audit", "Improvement Plan", "Visual Refresh", "Conversion Focus"],
  },
  {
    title: "Tools I Use",
    icon: "tools",
    items: ["Figma", "FigJam", "Framer", "Notion"],
  },
];

export const socials: PortfolioSocial[] = [
  { label: "Behance", href: "#", icon: "behance" },
  { label: "Dribbble", href: "#", icon: "dribbble" },
  { label: "Linkedin", href: "#", icon: "linkedin" },
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "Figma", href: "#", icon: "figma" },
  { label: "Instagram", href: "#", icon: "instagram" },
];

export const stats: PortfolioStat[] = [
  { value: "25+", label: "Projects completed" },
  { value: "3+", label: "Years of Experience" },
];

export const projectFilters = [
  "Explore All",
  "Mobile App",
  "Web Design",
  "Dashboard",
  "Case studies",
];

export const projects: PortfolioProject[] = [
  {
    title: "Elite Space Finder",
    description:
      "Bridging the gap between luxury living and personalised comfort through verified listings. Your ultimate destination for finding high-end residences and hotels.",
    image:
      "https://www.figma.com/api/mcp/asset/64df2c66-10fc-477f-a9a8-8fdf85938600",
    gradient: "linear-gradient(180deg, #131313 0%, #ef4502 100%)",
    category: "Mobile App",
  },
  {
    title: "Aura Modern Luxury",
    description:
      "A premium real estate experience designed for those who seek architectural excellence. Discover handpicked properties in the world's most prestigious locations.",
    image:
      "https://www.figma.com/api/mcp/asset/e404d727-870a-45b9-ab49-aaf061058fa4",
    gradient: "linear-gradient(180deg, #173551 0%, #ef4502 100%)",
    category: "Web Design",
  },
  {
    title: "SkyVoyage Global Travel",
    description:
      "Seamlessly navigate international destinations with our intuitive flight booking ecosystem. Experience the future of travel with real-time updates and premium deals.",
    image:
      "https://www.figma.com/api/mcp/asset/ae6ccda7-3e94-4427-ba94-ef2fc65602df",
    gradient: "linear-gradient(180deg, #53afe5 0%, #ef4502 100%)",
    category: "Mobile App",
  },
  {
    title: "VoltPro Energy Systems",
    description:
      "Delivering precision electrical solutions with a focus on safety, innovation, and reliability. Empowering modern homes and businesses with high-performance power.",
    image:
      "https://www.figma.com/api/mcp/asset/ba00ce8b-cd87-4223-9582-a0097c7b10e9",
    gradient: "linear-gradient(180deg, #d29ca6 0%, #ef4502 100%)",
    category: "Web Design",
  },
  {
    title: "Fintack Digital Finance",
    description:
      "A sophisticated and secure environment for managing multi-currency assets and global transactions. Take complete control of your financial future with advanced security.",
    image:
      "https://www.figma.com/api/mcp/asset/775f24ea-366a-4f8b-9419-12aa3c49179c",
    gradient: "linear-gradient(180deg, #cad9e1 0%, #ef4502 100%)",
    category: "Dashboard",
  },
  {
    title: "FlowPro Enterprise OS",
    description:
      "Optimise organisational efficiency with a robust platform built for high-performance teams. Streamline your entire workflow and eliminate operational bottlenecks.",
    image:
      "https://www.figma.com/api/mcp/asset/2bf02f63-b8b7-42cc-a0f1-140fe2ccbd21",
    gradient: "linear-gradient(180deg, #0b111d 0%, #ef4502 100%)",
    category: "Case studies",
  },
];

export const faqs: PortfolioFaq[] = [
  {
    question: "1. What type of projects do you work on?",
    answer:
      "I specialize in UI/UX design for websites, mobile apps, dashboards, and SaaS products. My focus is on creating clean, modern, and user-friendly interfaces that solve real problems.",
  },
  {
    question: "2. How do you start a new project?",
    answer:
      "I begin by understanding the client's goals, target users, and the problem the design should solve. Then I create user flows, wireframes, and high-fidelity designs while keeping the client involved at every stage.",
  },
  {
    question: "3. How do you handle feedback from clients?",
    answer:
      "I welcome client feedback and update designs based on their needs. I make sure to communicate clearly and explain design decisions so clients feel confident in the process.",
  },
  {
    question: "4. How do you ensure your designs are user-friendly?",
    answer:
      "I follow real-world user behavior patterns and create clear navigation, hierarchy, and interactions. Before final delivery, I test flows with simple scenarios to make sure the design feels intuitive.",
  },
  {
    question: "5. How long does it take to complete a project?",
    answer:
      "It depends on the project size. Small projects can take a few days, while full websites or apps may take 1-3 weeks. I focus on delivering high-quality designs within the agreed timeline.",
  },
  {
    question: "6. Do you work with international clients?",
    answer:
      "Yes. I have experience collaborating with clients from different countries and time zones. I maintain simple and professional communication to ensure smooth collaboration.",
  },
  {
    question: "7. What makes your design style unique?",
    answer:
      "I focus on calm simplicity and functional design. Every element, spacing, typography, and color is intentional, creating interfaces that feel clean, balanced, and easy to use.",
  },
  {
    question: "8. Why should someone hire you for their project?",
    answer:
      "I provide clear, user-centered designs, maintain professional communication, and deliver high-quality results on time. My goal is to turn complex ideas into simple, functional, and visually appealing designs.",
  },
];

export const aboutCopy = {
  title: "I'm Abu Rayhan",
  body:
    "I believe design should always be simple, functional, and easy to use. My process focuses on understanding users, identifying real problems, and creating thoughtful solutions that work in different types of projects.",
  email: "aburayhanadesigner@gmail.com",
  heroIntro:
    "I'm user Interface & Experience Designer with 3+ years of experience, dedicated to creating thoughtful and impactful design solutions with strong attention to detail.",
};
