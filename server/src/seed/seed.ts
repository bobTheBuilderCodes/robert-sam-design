import bcrypt from "bcryptjs";
import { connectDatabase } from "../config/db.js";
import { env } from "../config/env.js";
import { Project } from "../models/Project.js";
import { SiteContent } from "../models/SiteContent.js";
import { User } from "../models/User.js";

const projects = [
  {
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
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
    ],
    tags: ["Payments", "Onboarding", "B2B SaaS"],
    year: "2025",
    metrics: ["38% faster onboarding", "24% increase in activation"],
    tools: ["Figma", "FigJam", "Maze", "Notion"],
    heroLabel: "Lead Product Designer",
    seo: {
      title: "Zenith Pay Case Study",
      description: "Fintech product design case study focused on onboarding and analytics.",
      keywords: ["fintech", "product design"]
    },
    problem:
      "The product felt fragmented across onboarding, account setup, and transaction visibility, causing drop-off during activation.",
    research: ["Interviewed finance ops teams", "Mapped friction points in onboarding"],
    personas: ["Ops Lead", "Founder"],
    wireframes: ["Explored guided setup", "Validated analytics hierarchy"],
    results: ["Clearer onboarding", "Better trust and activation"],
    sortOrder: 1
  },
  {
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
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
    ],
    tags: ["Marketplace", "Luxury", "Mobile"],
    year: "2024",
    metrics: ["31% deeper listing engagement"],
    tools: ["Figma", "Hotjar"],
    heroLabel: "Senior UI/UX Designer",
    seo: {
      title: "AltaSpace Case Study",
      description: "Luxury real estate platform design case study.",
      keywords: ["real estate", "ux"]
    },
    problem: "Users struggled to compare premium listings without losing context.",
    research: ["Ran usability sessions", "Clustered user language around trust"],
    personas: ["Relocating executive", "Real estate advisor"],
    wireframes: ["Listing compare flow", "Neighborhood storytelling"],
    results: ["Better shortlisting", "More time on listing detail"],
    sortOrder: 2
  }
];

const siteContent = {
  hero: {
    name: "Robert Sam",
    title: "UI/UX Designer & Product Designer",
    intro:
      "I design high-conviction digital products for ambitious startups, blending strategic thinking with polished interfaces that feel effortless.",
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
    }
  ],
  timeline: [
    {
      id: "1",
      period: "2024 - Present",
      title: "Lead Product Designer",
      company: "Independent",
      summary: "Partnering with SaaS and fintech teams on product direction, systems, and launch-ready experiences."
    }
  ],
  skills: [
    {
      title: "Product Thinking",
      items: ["User research", "Journey mapping", "Information architecture"]
    },
    {
      title: "UI Craft",
      items: ["Visual systems", "Interaction design", "Design tokens"]
    }
  ],
  philosophy: [
    "Great interfaces should feel composed before they feel clever.",
    "Motion should support comprehension, hierarchy, and delight."
  ],
  funFacts: [
    "I collect landing page references and motion studies.",
    "I care deeply about typography and rhythm."
  ],
  certifications: ["Google UX Design Certificate"],
  seo: {
    title: "Robert Sam | Product Designer",
    description: "Premium UI/UX designer portfolio website.",
    keywords: ["ui ux designer", "portfolio", "product designer"]
  }
};

async function seed() {
  await connectDatabase();
  const hashedPassword = await bcrypt.hash(env.ADMIN_PASSWORD, 10);

  await User.findOneAndUpdate(
    { email: env.ADMIN_EMAIL },
    {
      name: "Portfolio Admin",
      email: env.ADMIN_EMAIL,
      password: hashedPassword,
      role: "admin"
    },
    { upsert: true, new: true }
  );

  await Project.deleteMany({});
  await Project.insertMany(projects);

  await SiteContent.findOneAndUpdate({}, siteContent, { upsert: true, new: true });

  console.log(`Seed complete. Admin login: ${env.ADMIN_EMAIL}`);
  process.exit(0);
}

void seed();
