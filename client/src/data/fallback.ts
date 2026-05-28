import { Project, SiteContent } from "../types";

export const fallbackProjects: Project[] = [
  {
    id: "1",
    slug: "zenith-pay",
    title: "Zenith Pay",
    category: "Fintech",
    summary: "A premium cross-border payment platform for modern finance teams.",
    description:
      "Designed a fast-moving fintech workflow that reduced friction across onboarding, analytics, and compliance tasks.",
    featured: true,
    published: true,
    coverImage:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
    ],
    tags: ["Payments", "Onboarding", "B2B SaaS"],
    year: "2025",
    metrics: ["38% faster onboarding", "24% increase in activation", "4.8/5 stakeholder score"],
    tools: ["Figma", "FigJam", "Maze", "Notion"],
    heroLabel: "Lead Product Designer",
    seo: {
      title: "Zenith Pay Case Study",
      description: "Fintech product design case study focused on onboarding and analytics.",
      keywords: ["fintech", "product design", "payments"]
    },
    problem:
      "The product felt fragmented across onboarding, account setup, and transaction visibility, causing drop-off during activation.",
    research: [
      "Interviewed 12 finance operations leads across startups and agencies.",
      "Audited onboarding sessions and mapped the top moments of confusion.",
      "Benchmarked category leaders to identify gaps in trust and clarity."
    ],
    personas: [
      "Ops Lead: needs fast approvals and auditability.",
      "Founder: wants a polished overview without operational detail overload."
    ],
    wireframes: [
      "Explored guided onboarding with progressive disclosure.",
      "Tested card-based analytics modules for fast scanning."
    ],
    results: [
      "Created a modular dashboard with better hierarchy and trust signals.",
      "Introduced guided setup and contextual education across critical tasks."
    ],
    sortOrder: 1
  },
  {
    id: "2",
    slug: "altaspace",
    title: "AltaSpace",
    category: "Real Estate",
    summary: "A refined real estate discovery experience with concierge-style search flows.",
    description:
      "Reframed property search around aspiration, neighborhood trust, and premium visual presentation.",
    featured: true,
    published: true,
    coverImage:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80"
    ],
    tags: ["Marketplace", "Luxury", "Mobile"],
    year: "2024",
    metrics: ["31% deeper listing engagement", "22% more saved properties"],
    tools: ["Figma", "Principle", "Hotjar"],
    heroLabel: "Senior UI/UX Designer",
    seo: {
      title: "AltaSpace Case Study",
      description: "Luxury real estate platform design system and search experience.",
      keywords: ["real estate", "ux", "ui designer"]
    },
    problem: "Users struggled to compare premium listings without losing context or emotional resonance.",
    research: [
      "Ran rapid usability sessions on search and comparison flow.",
      "Clustered user language around trust, ambience, and clarity."
    ],
    personas: [
      "Busy executive relocating with little time for manual filtering.",
      "Real estate advisor presenting high-end options to clients."
    ],
    wireframes: [
      "Built concierge-inspired listing cards and compare states.",
      "Structured neighborhood pages as immersive, editorial experiences."
    ],
    results: [
      "Balanced editorial visuals with clear action states and sticky comparisons.",
      "Improved confidence in shortlist decisions through contextual data."
    ],
    sortOrder: 2
  },
  {
    id: "3",
    slug: "orbit-ops",
    title: "Orbit Ops",
    category: "Dashboards",
    summary: "Operational SaaS workspace for high-velocity product and support teams.",
    description:
      "Brought clarity to complex service data with layered dashboards, smart filters, and a reusable component system.",
    featured: false,
    published: true,
    coverImage:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
    ],
    tags: ["B2B", "Analytics", "Design System"],
    year: "2023",
    metrics: ["42% quicker insight discovery"],
    tools: ["Figma", "Miro", "Storybook"],
    heroLabel: "Product Designer",
    seo: {
      title: "Orbit Ops Case Study",
      description: "Dashboard UX case study for support and product operations.",
      keywords: ["dashboards", "saas", "ux designer"]
    },
    problem: "Complex workflows forced teams to bounce between views just to answer simple operational questions.",
    research: [
      "Mapped the top ten cross-team workflows across support and operations.",
      "Identified repeated filter and context loss pain points."
    ],
    personas: [
      "Support manager watching live queues and escalations.",
      "Product ops specialist tracking SLA, trends, and anomalies."
    ],
    wireframes: [
      "Explored split-pane layouts and saved workspaces.",
      "Tested multi-density tables for expert users."
    ],
    results: [
      "Created a scalable dashboard framework with clearer priority states.",
      "Reduced time-to-insight for common support operations tasks."
    ],
    sortOrder: 3
  }
];

export const fallbackSiteContent: SiteContent = {
  hero: {
    name: "Robert Sam",
    title: "UI/UX Designer",
    intro:
      "I design UX so smooth, users don’t realize they were about to get frustrated.",
    availability: "Available for select freelance and in-house opportunities"
  },
  brands: ["Stripe", "Framer", "Linear", "Notion", "Dropbox", "Vercel"],
  testimonials: [
    {
      id: "1",
      quote:
        "Robert brings the rare combination of strategic product thinking and a visual eye that makes teams trust the direction immediately.",
      name: "Ava Thompson",
      role: "VP Product",
      company: "Nova Labs"
    },
    {
      id: "2",
      quote:
        "He translated a complex product into something that felt premium, clear, and incredibly easy to demo to investors.",
      name: "Daniel Mensah",
      role: "Founder",
      company: "Zenith Pay"
    }
  ],
  timeline: [
    {
      id: "1",
      period: "Oct 2021 - Sept 2022",
      title: "Digital Innovation Programme in UI UX Design",
      company: "AmaliTech gGmbH",
      summary: "Built practical foundations in UX research, wireframing, visual design, prototyping, and design thinking through focused product design training."
    },
    {
      id: "2",
      period: "Oct 2022 - Jun 2023",
      title: "Junior UX/XI Designer",
      company: "AmaliTech Services GmbH, Takoradi, Ghana",
      summary: "Contributed to UI/UX delivery across enterprise and startup products, producing flows, prototypes, and interface improvements that strengthened usability and product quality."
    },
    {
      id: "3",
      period: "Jul 2023 - Jun 2025",
      title: "Mid-level UX/UI Designer",
      company: "AmaliTech Services GmbH, Takoradi, Ghana",
      summary: "Led design execution across multiple projects, collaborated with international Agile teams, and improved alignment between design, engineering, and product stakeholders."
    },
    {
      id: "4",
      period: "Jul 2025 - Present",
      title: "Senior UX/UI Designer",
      company: "AmaliTech Services GmbH, Takoradi, Ghana",
      summary: "Leading high-impact UI/UX work, mentoring junior designers, driving design chapter initiatives, and elevating UX and visual design standards across projects."
    }
  ],
  skills: [
    {
      title: "Design Skills",
      items: ["Visual Design (+++)", "UX Research (+++)", "Wireframing (+++)", "Prototyping (+++)"]
    },
    {
      title: "Supporting Skills",
      items: ["Usability Testing (++)", "HTML/CSS (++)", "JavaScript (+)", "React JS (+)"]
    },
    {
      title: "Tools",
      items: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Adobe XD", "Canva", "Jira", "VS Code"]
    },
    {
      title: "Languages",
      items: ["English (++++)", "Twi (++++)"]
    }
  ],
  philosophy: [
    "Great interfaces should feel composed before they feel clever.",
    "The best product decisions often come from reducing noise, not adding novelty.",
    "Motion should support comprehension, hierarchy, and delight in equal measure."
  ],
  funFacts: [
    "I collect niche landing page references and motion studies.",
    "I enjoy translating product strategy into investor-ready storytelling.",
    "I care deeply about typography, rhythm, and making dense UIs feel calm."
  ],
  certifications: [
    "UI/UX Design with Figma — Gymnasium, 2023",
    "Design Thinking — IBM, 2023"
  ],
  seo: {
    title: "Robert Sam | Product Designer",
    description: "Premium UI/UX designer portfolio website with dynamic case studies.",
    keywords: ["ui ux designer", "product designer", "portfolio"]
  }
};
