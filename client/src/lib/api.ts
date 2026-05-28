import { ContactPayload, Project, SiteContent } from "../types";
import { fallbackProjects, fallbackSiteContent } from "../data/fallback";
import { hasStoredAdminProjects, readAdminProjects } from "./admin-store";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

function getAuthToken() {
  return localStorage.getItem("portfolio-admin-token");
}

function normalizeProject(project: Project & { _id?: string }): Project {
  return {
    ...project,
    id: project.id ?? project._id ?? crypto.randomUUID()
  };
}

async function request<T>(path: string, init?: RequestInit, fallback?: T): Promise<T> {
  try {
    const token = getAuthToken();
    const response = await fetch(`${API_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(init?.headers ?? {})
      },
      ...init
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  } catch (error) {
    if (fallback !== undefined) {
      return fallback;
    }

    throw error;
  }
}

export function getProjects() {
  if (hasStoredAdminProjects()) {
    return Promise.resolve(readAdminProjects().map(normalizeProject));
  }

  return request<Array<Project & { _id?: string }>>("/projects", undefined, fallbackProjects).then(
    (projects) => projects.map(normalizeProject)
  );
}

export async function getProject(slug: string) {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

export function getSiteContent() {
  return request<Partial<SiteContent>>("/content/site", undefined, fallbackSiteContent).then(
    (content) => {
      if (!content.hero) {
        return fallbackSiteContent;
      }

      return {
        ...fallbackSiteContent,
        ...content
      } as SiteContent;
    }
  );
}

export function sendContactMessage(payload: ContactPayload) {
  return request<{ success: boolean }>("/content/contact", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function adminLogin(email: string, password: string) {
  return request<{ token: string; user: { email: string; name: string } }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
}

export function createAdminProject(payload: Project) {
  return request<Project & { _id?: string }>("/projects", {
    method: "POST",
    body: JSON.stringify(payload)
  }).then(normalizeProject);
}

export function updateAdminProject(id: string, payload: Partial<Project>) {
  return request<Project & { _id?: string }>(`/projects/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  }).then(normalizeProject);
}

export function deleteAdminProject(id: string) {
  return request<void>(`/projects/${id}`, {
    method: "DELETE"
  });
}

export function updateAdminSiteContent(payload: SiteContent) {
  return request<SiteContent>("/content/site", {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}
