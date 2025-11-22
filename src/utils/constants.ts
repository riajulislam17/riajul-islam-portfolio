import {
  FaReact,
  FaNodeJs,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiRedux,
  SiNestjs,
  SiExpress,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiVercel,
  SiPostman,
} from "react-icons/si";
import type {
  PersonalInfo,
  HeroContent,
  ProfileContent,
  Statistic,
  SkillCategory,
  Experience,
  Project,
  Education,
  Achievement,
  SocialLink,
  NavLink,
  SiteConfig,
  AdditionalSkill,
  Testimonial,
  BlogPost,
} from "./types";

// ===========================================
// SITE CONFIGURATION
// ===========================================
export const siteConfig: SiteConfig = {
  title: "Riajul Islam - Portfolio",
  description:
    "Frontend Developer with 3.5 years of experience building scalable, responsive web applications with modern technologies.",
  keywords: [
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Web Developer",
    "Bangladesh",
  ],
  author: "MD. Riajul Islam",
  siteUrl: "",
  ogImage: "",
};

// ===========================================
// PERSONAL INFORMATION
// ===========================================
export const personalInfo: PersonalInfo = {
  name: "MD. RIAJUL ISLAM",
  title: "Frontend Developer",
  phone: "(+880) 1521 431322",
  email: "riajul22.cse.bd@gmail.com",
  location: "Demra, Dhaka, Bangladesh-1361",
  github: "https://github.com/riajulislam17",
  linkedin: "https://www.linkedin.com/in/riajulislam17",
  resumePath: "/riajul_islam_resume.pdf",
  avatar: "",
};

// ===========================================
// HERO SECTION CONTENT
// ===========================================
export const heroContent: HeroContent = {
  greeting: "Welcome to my portfolio",
  subtitle:
    "3.5 years of experience building scalable, responsive web applications with modern technologies. Passionate about creating exceptional user experiences.",
  description:
    "Frontend Developer specializing in React, Next.js, and TypeScript",
  primaryCTA: {
    text: "View My Work",
    href: "#projects",
  },
  secondaryCTA: {
    text: "Contact Me",
    href: "#contact",
  },
};

// ===========================================
// PROFILE/ABOUT SECTION
// ===========================================
export const profile: ProfileContent = {
  summary:
    "Frontend Developer with 3.5 years of experience in scalable, responsive web apps, clean architecture, and debugging. Interested in utilizing modern technology to create top-notch web applications and discovering new technologies.",
  highlights: [
    "E-Commerce Development",
    "Real-time Applications",
    "POS Systems",
    "Clean Architecture",
  ],
};

// ===========================================
// STATISTICS
// ===========================================
export const statistics: Statistic[] = [
  {
    label: "Years Experience",
    value: "3.5+",
    icon: "💼",
    description: "Professional experience",
  },
  {
    label: "Major Projects",
    value: "6+",
    icon: "🚀",
    description: "Production applications",
  },
  {
    label: "Order Increase",
    value: "70%",
    icon: "📈",
    description: "Chat system impact",
  },
  {
    label: "NPM Package",
    value: "1",
    icon: "📦",
    description: "Open source contribution",
  },
];

// ===========================================
// KEY ACHIEVEMENTS
// ===========================================
export const achievements: Achievement[] = [
  {
    title: "Real-time Chat System",
    description: "Increased manual orders by 70%",
    icon: "💬",
    color: "purple",
  },
  {
    title: "Full-featured POS System",
    description: "Refund, exchange, and cross-exchange orders",
    icon: "🏪",
    color: "violet",
  },
  {
    title: "NPM Package Author",
    description: "react-product-video-showcase",
    icon: "📦",
    color: "blue",
  },
];

// ===========================================
// SKILLS
// ===========================================
export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    gradient: "from-purple-500 to-violet-500",
    skills: [
      { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
      { name: "React.js", icon: FaReact, color: "#61DAFB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Redux Toolkit", icon: SiRedux, color: "#764ABC" },
    ],
  },
  {
    title: "Backend",
    gradient: "from-blue-500 to-cyan-500",
    skills: [
      { name: "Node.js", icon: FaNodeJs, color: "#339933" },
      { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
      { name: "Express.js", icon: SiExpress, color: "#000000" },
    ],
  },
  {
    title: "Database",
    gradient: "from-green-500 to-teal-500",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    title: "Tools",
    gradient: "from-orange-500 to-amber-500",
    skills: [
      { name: "GitHub", icon: FaGithub, color: "#181717" },
      { name: "Vercel", icon: SiVercel, color: "#000000" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    ],
  },
];

// Additional skills (text only) - easy to add more
export const additionalSkills: AdditionalSkill[] = [
  "Material UI",
  "Redux Toolkit",
  "Context API",
  "REST APIs",
  "Git",
  "Responsive Design",
  "Clean Architecture",
];

// Legacy export for backward compatibility
export const skills = {
  frontend: skillCategories[0].skills,
  backend: skillCategories[1].skills,
  database: skillCategories[2].skills,
  tools: skillCategories[3].skills,
};

// ===========================================
// WORK EXPERIENCE
// ===========================================
export const experiences: Experience[] = [
  {
    id: 1,
    company: "Bit Byte Technology Ltd",
    role: "Software Engineer",
    period: "January 2023 – Present",
    type: "Full-time",
    achievements: [
      "Contributed to the development of E-Commerce, Point of Sale, Chat Application and online ticket booking web applications using ReactJS, NextJS, Tailwind, and MaterialUI.",
      "Developed a real-time chat system that increased manual orders by approximately 70%.",
      "Developed a fully functional Point of Sale (POS) system with features like refund, exchange, cross-exchange orders, and seamless calculation.",
      "Built a secure payment system for secure transactions with condition based partial payment.",
      "Implemented a dynamic card-based system (membership, discount, and gift cards) where users can apply them during purchases for personalized offers and rewards.",
      "Implemented a barcode generation module with both single and bulk (CSV upload) options, supporting multiple label sizes (e.g., 38×25 mm, 76×50 mm, A4).",
    ],
    technologies: [
      "ReactJS",
      "NextJS",
      "TypeScript",
      "Tailwind CSS",
      "MaterialUI",
      "Redux",
    ],
  },
  {
    id: 2,
    company: "Digicon Technologies Ltd",
    role: "Frontend Developer",
    period: "September 2022 – December 2022",
    type: "Full-time",
    achievements: [
      "Developed with ReactJS, Tailwind, and MaterialUI.",
      "Contributed to the development process of the Employee Management System application component by participating in the system's frontend and API integration.",
      "Integrated conveyance slips and leave process module.",
    ],
    technologies: ["ReactJS", "Tailwind CSS", "MaterialUI"],
  },
  {
    id: 3,
    company: "KPR Tech",
    role: "Software Engineer Intern",
    period: "June 2022 – August 2022",
    type: "Internship",
    achievements: [
      "Participated in the development process of multiple projects utilizing MERN Stack technology.",
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
  },
];

// ===========================================
// PROJECTS
// ===========================================

// Available gradient options for projects
export const projectGradients = [
  "from-purple-500 to-violet-500",
  "from-blue-500 to-cyan-500",
  "from-green-500 to-teal-500",
  "from-orange-500 to-amber-500",
  "from-red-500 to-rose-500",
  "from-indigo-500 to-purple-500",
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Point of Sale",
    subtitle: "E-Commerce Admin Panel",
    description:
      "Full-featured e-commerce platform with customer and admin panels. Includes product management, order processing, and payment integration.",
    type: "Customer & Admin Panel",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux",
    ],
    features: [
      "Multiple Payment Method",
      "Refund",
      "Exchange",
      "Cross Exchange",
      "Multiple Discount",
    ],
    gradient: "from-purple-500 to-violet-500",
    liveUrl: "#",
    featured: true,
    caseStudy: {
      problem: "Traditional e-commerce platforms lacked robust in-store POS capabilities. Retailers needed a unified system to handle complex transactions including refunds, exchanges, and cross-exchanges without manual calculations.",
      solution: "Built a comprehensive POS system integrated with the e-commerce platform. Implemented real-time inventory sync, multiple payment methods (cash, card, mobile), and automated calculation engine for complex transaction types.",
      challenges: [
        "Handling cross-exchange calculations with different product prices",
        "Real-time inventory synchronization across channels",
        "Supporting multiple discount types (percentage, fixed, BOGO)",
        "Barcode generation with multiple label size formats",
      ],
      impact: [
        "Reduced transaction processing time by 60%",
        "Eliminated manual calculation errors",
        "Enabled seamless omnichannel retail operations",
        "Supported bulk barcode generation for inventory management",
      ],
    },
  },
  {
    id: 2,
    title: "Chat System",
    subtitle: "E-Commerce Platform",
    description:
      "Full-featured e-commerce platform with customer and admin panels. Includes product management, order processing, and payment integration.",
    type: "Customer & Admin Panel",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux",
    ],
    features: [
      "Text Message",
      "Specific Message Replay",
      "Predefine Generic Message System",
      "Media Supported (Image)",
      "Product Link Share",
      "Product Preview",
    ],
    gradient: "from-purple-500 to-violet-500",
    liveUrl: "https://anzaarlifestyle.com/",
    featured: true,
    caseStudy: {
      problem: "E-commerce customers had no direct way to communicate with sellers. Order inquiries, product questions, and support requests were handled through slow email or phone calls, leading to lost sales opportunities.",
      solution: "Developed a real-time chat system using WebSocket technology. Implemented features like message threading, image sharing, product link previews, and predefined quick responses for common queries.",
      challenges: [
        "Implementing real-time WebSocket connections at scale",
        "Building product preview cards from shared links",
        "Creating efficient message threading for replies",
        "Handling media uploads with image optimization",
      ],
      impact: [
        "Increased manual orders by approximately 70%",
        "Reduced customer response time from hours to minutes",
        "Improved customer satisfaction scores",
        "Enabled direct product recommendations during chat",
      ],
    },
  },
  {
    id: 3,
    title: "Anzaar",
    subtitle: "E-Commerce Platform",
    description:
      "Full-featured e-commerce platform with customer and admin panels. Includes product management, order processing, and payment integration.",
    type: "Customer & Admin Panel",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux",
    ],
    features: [
      "Product Catalog",
      "Shopping Cart",
      "Payment Gateway",
      "Order Management",
      "Admin Dashboard",
    ],
    gradient: "from-purple-500 to-violet-500",
    liveUrl: "https://anzaarlifestyle.com/",
    featured: true,
    caseStudy: {
      problem: "Anzaar Lifestyle needed a modern e-commerce platform to showcase their lifestyle products. Their existing solution was outdated, slow, and didn't provide a good mobile shopping experience.",
      solution: "Built a complete e-commerce solution with Next.js for SEO optimization and fast page loads. Implemented a robust admin panel for inventory, orders, and customer management with real-time analytics.",
      challenges: [
        "Optimizing product images for fast loading",
        "Implementing secure payment gateway integration",
        "Building responsive design for mobile-first experience",
        "Creating efficient product search and filtering",
      ],
      impact: [
        "Improved page load time by 40%",
        "Enhanced mobile conversion rates",
        "Streamlined order management workflow",
        "Enabled data-driven decisions with analytics dashboard",
      ],
    },
  },
  {
    id: 4,
    title: "Gadget & Gear",
    subtitle: "E-Commerce Admin Panel",
    description:
      "Comprehensive admin panel for managing e-commerce operations, inventory, and customer orders efficiently.",
    type: "Admin Panel",
    technologies: ["Next.js", "React.js", "MaterialUI", "Redux Toolkit"],
    features: [
      "Inventory Management",
      "Order Processing",
      "Analytics Dashboard",
      "User Management",
    ],
    gradient: "from-blue-500 to-cyan-500",
    liveUrl: "https://gadgetandgear.com/",
    featured: true,
    caseStudy: {
      problem: "Gadget & Gear, a leading electronics retailer, struggled with managing large inventory across multiple categories. Manual tracking led to stockouts and overselling issues.",
      solution: "Developed a comprehensive admin panel with real-time inventory tracking, automated stock alerts, and detailed analytics. Built with MaterialUI for consistent design and Redux Toolkit for state management.",
      challenges: [
        "Managing thousands of SKUs across categories",
        "Building real-time inventory sync system",
        "Creating comprehensive analytics dashboard",
        "Implementing role-based access control",
      ],
      impact: [
        "Reduced stockout incidents by 80%",
        "Improved inventory accuracy to 99%",
        "Enabled faster order processing",
        "Provided actionable insights through analytics",
      ],
    },
  },
  {
    id: 5,
    title: "Bitcommerz",
    subtitle: "SAAS E-Commerce Platform",
    description:
      "Multi-tenant SAAS platform enabling businesses to create and manage their own e-commerce stores.",
    type: "Admin Panel",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit"],
    features: [
      "Multi-tenant Architecture",
      "Store Customization",
      "Payment Integration",
      "Analytics",
    ],
    gradient: "from-green-500 to-teal-500",
    liveUrl: "https://bitcommerz.com/",
    featured: true,
    caseStudy: {
      problem: "Small businesses in Bangladesh needed affordable e-commerce solutions but couldn't afford custom development. Existing platforms were either too expensive or lacked local payment integrations.",
      solution: "Created a multi-tenant SAAS platform where businesses can launch their own branded stores in minutes. Implemented local payment gateways, customizable themes, and shared infrastructure for cost efficiency.",
      challenges: [
        "Designing scalable multi-tenant database architecture",
        "Building theme customization engine",
        "Integrating multiple local payment gateways",
        "Ensuring data isolation between tenants",
      ],
      impact: [
        "Enabled 50+ businesses to go online",
        "Reduced store setup time from weeks to hours",
        "Provided affordable e-commerce solution for SMEs",
        "Supported local payment methods for Bangladesh market",
      ],
    },
  },
  {
    id: 6,
    title: "react-product-video-showcase",
    subtitle: "NPM Package",
    description:
      "A responsive YouTube and Facebook video-based product slider component for React applications.",
    type: "Open Source",
    technologies: ["React.js", "TypeScript", "NPM"],
    features: [
      "YouTube Integration",
      "Facebook Videos",
      "Responsive Design",
      "Easy Integration",
    ],
    gradient: "from-orange-500 to-amber-500",
    npmUrl: "https://www.npmjs.com/package/react-product-video-showcase",
    demoUrl: "https://react-product-video-showcase.vercel.app/",
    featured: true,
    caseStudy: {
      problem: "E-commerce websites needed to showcase product videos from YouTube and Facebook, but there was no easy-to-use React component that handled both platforms with a responsive slider interface.",
      solution: "Built and published an open-source NPM package that provides a plug-and-play video slider component. Supports both YouTube and Facebook video embeds with customizable styling and responsive breakpoints.",
      challenges: [
        "Creating a unified API for different video platforms",
        "Handling responsive design across all screen sizes",
        "Writing comprehensive TypeScript definitions",
        "Setting up automated NPM publishing workflow",
      ],
      impact: [
        "Published on NPM for public use",
        "Simplified video showcase implementation",
        "First open-source contribution to React ecosystem",
        "Live demo available for testing",
      ],
    },
  },
];

// Helper function to get featured projects only
export const getFeaturedProjects = () => projects.filter((p) => p.featured);

// Helper function to add a new project (for reference)
export const createProject = (project: Omit<Project, "id">): Project => ({
  ...project,
  id: projects.length + 1,
});

// ===========================================
// EDUCATION
// ===========================================
export const education: Education = {
  degree: "B.Sc. in Computer Science & Engineering",
  institution: "Daffodil International University",
  cgpa: "3.09",
  year: "2021",
  location: "Dhaka, Bangladesh",
};

// ===========================================
// SOCIAL LINKS
// ===========================================
export const socialLinks: SocialLink[] = [
  {
    name: "Email",
    icon: FaEnvelope,
    url: `mailto:${personalInfo.email}`,
    color: "#8b5cf6",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    url: personalInfo.github,
    color: "#181717",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: personalInfo.linkedin,
    color: "#0A66C2",
  },
  {
    name: "Phone",
    icon: FaPhone,
    url: `tel:${personalInfo.phone}`,
    color: "#25D366",
  },
  {
    name: "Whats App",
    icon: FaWhatsapp,
    url: `tel:${personalInfo.phone}`,
    color: "#25D366",
  },
];

// ===========================================
// NAVIGATION LINKS
// ===========================================
export const navLinks: NavLink[] = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  // { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

// ===========================================
// CONTACT PAGE CONTENT
// ===========================================
export const contactContent = {
  title: "Get In Touch",
  subtitle: "Contact Me",
  description:
    "Have a project in mind or want to collaborate? Feel free to reach out!",
  formLabels: {
    name: "Name",
    email: "Email",
    subject: "Subject",
    message: "Message",
    submit: "Send Message",
    submitting: "Sending...",
  },
  successMessage: "Message sent successfully! I'll get back to you soon.",
  errorMessage: "Something went wrong. Please try again.",
};

// ===========================================
// FOOTER CONTENT
// ===========================================
export const footerContent = {
  description:
    "Frontend Developer passionate about building exceptional web experiences with modern technologies.",
  copyright: `© ${new Date().getFullYear()} ${
    personalInfo.name
  }. All rights reserved.`,
  madeWith: "Made with",
  techStack: "Next.js & Framer Motion",
};

// ===========================================
// TESTIMONIALS
// ===========================================
export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ahmed Rahman",
    role: "Project Manager",
    company: "Bit Byte Technology Ltd",
    content:
      "Riajul consistently delivers high-quality code and has been instrumental in developing our POS system. His attention to detail and problem-solving skills are exceptional.",
    rating: 5,
    date: "2024",
  },
  {
    id: 2,
    name: "Sarah Khan",
    role: "Product Owner",
    company: "Anzaar Lifestyle",
    content:
      "The chat system Riajul built transformed our customer engagement. Manual orders increased by 70%! He truly understands business needs and translates them into effective solutions.",
    rating: 5,
    date: "2024",
  },
  {
    id: 3,
    name: "Mohammad Hasan",
    role: "Tech Lead",
    company: "Gadget & Gear",
    content:
      "Working with Riajul was a pleasure. He quickly grasped our requirements and delivered a robust admin panel that significantly improved our operations.",
    rating: 5,
    date: "2023",
  },
  {
    id: 4,
    name: "Fatima Begum",
    role: "CEO",
    company: "Bitcommerz",
    content:
      "Riajul's expertise in React and Next.js helped us build a scalable SAAS platform. His code quality and architecture decisions have been outstanding.",
    rating: 5,
    date: "2023",
  },
];

// ===========================================
// BLOG POSTS / ARTICLES
// ===========================================
export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Building Scalable E-Commerce Applications with Next.js",
    excerpt:
      "Learn how to architect and build high-performance e-commerce applications using Next.js, focusing on SEO, performance optimization, and user experience.",
    category: "Web Development",
    readTime: "8 min read",
    date: "2024-10-15",
    tags: ["Next.js", "E-Commerce", "Performance"],
    featured: true,
  },
  {
    id: 2,
    title: "Real-time Chat Systems: Architecture & Implementation",
    excerpt:
      "A deep dive into building real-time chat applications using WebSockets, covering message threading, media handling, and scalability considerations.",
    category: "Backend",
    readTime: "12 min read",
    date: "2024-08-20",
    tags: ["WebSocket", "Real-time", "Chat"],
    featured: true,
  },
  {
    id: 3,
    title: "Creating Custom React Components for NPM",
    excerpt:
      "Step-by-step guide on how to create, test, and publish your own React component library to NPM with TypeScript support.",
    category: "Open Source",
    readTime: "10 min read",
    date: "2024-06-12",
    tags: ["React", "NPM", "TypeScript"],
    featured: true,
  },
  {
    id: 4,
    title: "State Management in Large React Applications",
    excerpt:
      "Comparing Redux Toolkit, Zustand, and Context API for managing complex state in enterprise React applications.",
    category: "React",
    readTime: "7 min read",
    date: "2024-04-08",
    tags: ["React", "Redux", "State Management"],
    featured: false,
  },
  {
    id: 5,
    title: "Building a POS System: Lessons Learned",
    excerpt:
      "Insights from developing a full-featured Point of Sale system, including handling complex transactions and real-time inventory sync.",
    category: "Case Study",
    readTime: "15 min read",
    date: "2024-02-25",
    tags: ["POS", "E-Commerce", "Architecture"],
    featured: true,
  },
  {
    id: 6,
    title: "TypeScript Best Practices for Frontend Developers",
    excerpt:
      "Essential TypeScript patterns and best practices to write cleaner, more maintainable React code.",
    category: "TypeScript",
    readTime: "6 min read",
    date: "2024-01-10",
    tags: ["TypeScript", "React", "Best Practices"],
    featured: false,
  },
];
