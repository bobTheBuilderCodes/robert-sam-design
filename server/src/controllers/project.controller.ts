import { Request, Response } from "express";
import { z } from "zod";
import { Project } from "../models/Project.js";
import { slugify } from "../utils/slugify.js";

const projectSchema = z.object({
  title: z.string().min(1),
  category: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().min(1),
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
  coverImage: z.string().url(),
  gallery: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  year: z.string().default(""),
  metrics: z.array(z.string()).default([]),
  tools: z.array(z.string()).default([]),
  heroLabel: z.string().default(""),
  seo: z
    .object({
      title: z.string().default(""),
      description: z.string().default(""),
      keywords: z.array(z.string()).default([])
    })
    .default({ title: "", description: "", keywords: [] }),
  problem: z.string().default(""),
  research: z.array(z.string()).default([]),
  personas: z.array(z.string()).default([]),
  wireframes: z.array(z.string()).default([]),
  results: z.array(z.string()).default([]),
  sortOrder: z.number().default(0)
});

export async function getProjects(_request: Request, response: Response) {
  const projects = await Project.find().sort({ sortOrder: 1, createdAt: -1 }).lean();
  response.json(projects);
}

export async function getProjectBySlug(request: Request, response: Response) {
  const project = await Project.findOne({ slug: request.params.slug }).lean();

  if (!project) {
    return response.status(404).json({ message: "Project not found" });
  }

  return response.json(project);
}

export async function createProject(request: Request, response: Response) {
  const payload = projectSchema.parse(request.body);
  const project = await Project.create(payload);
  response.status(201).json(project);
}

export async function updateProject(request: Request, response: Response) {
  const payload = projectSchema.partial().parse(request.body);
  const nextPayload = {
    ...payload,
    ...(payload.title ? { slug: slugify(payload.title) } : {})
  };
  const project = await Project.findByIdAndUpdate(request.params.id, nextPayload, {
    new: true
  });

  if (!project) {
    return response.status(404).json({ message: "Project not found" });
  }

  response.json(project);
}

export async function deleteProject(request: Request, response: Response) {
  const project = await Project.findByIdAndDelete(request.params.id);

  if (!project) {
    return response.status(404).json({ message: "Project not found" });
  }

  response.status(204).send();
}
