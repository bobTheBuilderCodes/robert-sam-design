import { Request, Response } from "express";
import { z } from "zod";
import { ContactMessage } from "../models/ContactMessage.js";
import { Project } from "../models/Project.js";
import { SiteContent } from "../models/SiteContent.js";

const siteContentSchema = z.object({
  hero: z.object({
    name: z.string(),
    title: z.string(),
    intro: z.string(),
    availability: z.string()
  }),
  brands: z.array(z.string()),
  testimonials: z.array(
    z.object({
      id: z.string(),
      quote: z.string(),
      name: z.string(),
      role: z.string(),
      company: z.string()
    })
  ),
  timeline: z.array(
    z.object({
      id: z.string(),
      period: z.string(),
      title: z.string(),
      company: z.string(),
      summary: z.string()
    })
  ),
  skills: z.array(
    z.object({
      title: z.string(),
      items: z.array(z.string())
    })
  ),
  philosophy: z.array(z.string()),
  funFacts: z.array(z.string()),
  certifications: z.array(z.string()),
  seo: z
    .object({
      title: z.string(),
      description: z.string(),
      keywords: z.array(z.string())
    })
    .optional()
});

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10)
});

export async function getSiteContent(_request: Request, response: Response) {
  const content = await SiteContent.findOne().lean();
  response.json(content ?? {});
}

export async function updateSiteContent(request: Request, response: Response) {
  const payload = siteContentSchema.parse(request.body);
  const content = await SiteContent.findOneAndUpdate({}, payload, {
    new: true,
    upsert: true
  });
  response.json(content);
}

export async function createContactMessage(request: Request, response: Response) {
  const payload = contactSchema.parse(request.body);
  await ContactMessage.create(payload);
  response.status(201).json({ success: true });
}

export async function getDashboardOverview(_request: Request, response: Response) {
  const [projectCount, messageCount] = await Promise.all([
    Project.countDocuments(),
    ContactMessage.countDocuments()
  ]);

  response.json({
    projects: projectCount,
    messages: messageCount,
    lighthouseTarget: 90,
    seoHealth: "Strong foundation"
  });
}
