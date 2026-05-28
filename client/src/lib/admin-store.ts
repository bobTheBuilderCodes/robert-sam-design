import { fallbackProjects } from "../data/fallback";
import { Category, Project } from "../types";

const SESSION_KEY = "portfolio-admin-session";
const PROJECTS_KEY = "portfolio-admin-projects";

export const adminCredentials = {
  email: "admin@robertsam.design",
  password: "RobertSam123!"
};

function readJson<T>(key: string, fallback: T) {
  const raw = localStorage.getItem(key);

  if (!raw) {
    return fallback;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function hasStoredAdminProjects() {
  return localStorage.getItem(PROJECTS_KEY) !== null;
}

export function isAdminAuthenticated() {
  return localStorage.getItem(SESSION_KEY) === "authenticated";
}

export function authenticateAdmin(email: string, password: string) {
  if (email === adminCredentials.email && password === adminCredentials.password) {
    localStorage.setItem(SESSION_KEY, "authenticated");
    return true;
  }

  return false;
}

export function logoutAdmin() {
  localStorage.removeItem(SESSION_KEY);
}

export function readAdminProjects() {
  const projects = readJson<Project[]>(PROJECTS_KEY, fallbackProjects);
  return projects.map(normalizeProject);
}

export function saveAdminProjects(projects: Project[]) {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

export function normalizeProject(project: Project): Project {
  return {
    ...project,
    id: project.id || crypto.randomUUID(),
    slug: project.slug || slugify(project.title)
  };
}

export function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function createEmptyProject(category: Category = "SaaS"): Project {
  return normalizeProject({
    id: crypto.randomUUID(),
    slug: "",
    title: "",
    category,
    summary: "",
    description: "",
    featured: false,
    published: true,
    coverImage: "",
    gallery: [],
    tags: [],
    year: "",
    metrics: [],
    tools: [],
    heroLabel: "",
    seo: {
      title: "",
      description: "",
      keywords: []
    },
    problem: "",
    research: [],
    personas: [],
    wireframes: [],
    results: [],
    sortOrder: 0
  });
}
