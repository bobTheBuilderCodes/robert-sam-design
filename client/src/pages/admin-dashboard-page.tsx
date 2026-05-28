import {
  LayoutDashboard,
  PencilRuler,
  Plus,
  Save,
  Star,
  Trash2,
  Workflow
} from "lucide-react";
import { ReactNode, useEffect, useMemo, useState } from "react";
import { Button } from "../components/ui/button";
import { Input, Textarea } from "../components/ui/field";
import { PageContainer } from "../components/layout/page-container";
import { PageIntro } from "../components/layout/page-intro";
import {
  createEmptyProject,
  readAdminProjects,
  saveAdminProjects,
  slugify
} from "../lib/admin-store";
import { Category, Project } from "../types";

const categories: Category[] = [
  "Mobile Apps",
  "Dashboards",
  "Fintech",
  "Real Estate",
  "SaaS",
  "Branding"
];

function MetricCard({ label, value, icon }: { label: string; value: string; icon: ReactNode }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{label}</p>
        {icon}
      </div>
      <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
    </div>
  );
}

function splitLines(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function joinLines(items: string[]) {
  return items.join("\n");
}

function toForm(project: Project) {
  return {
    ...project,
    tags: joinLines(project.tags),
    tools: joinLines(project.tools),
    metrics: joinLines(project.metrics),
    gallery: joinLines(project.gallery),
    research: joinLines(project.research),
    personas: joinLines(project.personas),
    wireframes: joinLines(project.wireframes),
    results: joinLines(project.results),
    seoKeywords: joinLines(project.seo.keywords)
  };
}

type ProjectForm = ReturnType<typeof toForm>;

function toProject(form: ProjectForm): Project {
  const title = form.title.trim();

  return {
    ...form,
    id: form.id || crypto.randomUUID(),
    slug: form.slug || slugify(title),
    tags: splitLines(form.tags),
    tools: splitLines(form.tools),
    metrics: splitLines(form.metrics),
    gallery: splitLines(form.gallery),
    research: splitLines(form.research),
    personas: splitLines(form.personas),
    wireframes: splitLines(form.wireframes),
    results: splitLines(form.results),
    seo: {
      title: form.seo.title,
      description: form.seo.description,
      keywords: splitLines(form.seoKeywords)
    }
  };
}

export function AdminDashboardPage() {
  const [projects, setProjects] = useState<Project[]>(() => readAdminProjects());
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState<ProjectForm>(() => toForm(createEmptyProject()));
  const [status, setStatus] = useState("Ready to add a project.");

  useEffect(() => {
    setProjects(readAdminProjects());
  }, []);

  const activeProject = useMemo(
    () => projects.find((project) => project.id === activeProjectId) ?? null,
    [activeProjectId, projects]
  );

  function syncProjects(nextProjects: Project[]) {
    setProjects(nextProjects);
    saveAdminProjects(nextProjects);
  }

  function resetForm(project?: Project) {
    const draft = project ? toForm(project) : toForm(createEmptyProject());
    setActiveProjectId(project?.id ?? null);
    setProjectForm(draft);
    setStatus(project ? "Editing existing project." : "Ready to add a project.");
  }

  function handleSave() {
    const nextProject = toProject({
      ...projectForm,
      slug: slugify(projectForm.title),
      title: projectForm.title.trim()
    });

    if (!nextProject.title) {
      setStatus("Project title is required.");
      return;
    }

    const exists = projects.some((project) => project.id === nextProject.id);
    const nextProjects = exists
      ? projects.map((project) => (project.id === nextProject.id ? nextProject : project))
      : [nextProject, ...projects];

    syncProjects(nextProjects);
    setActiveProjectId(nextProject.id);
    setProjectForm(toForm(nextProject));
    setStatus(exists ? "Project updated locally." : "Project created locally.");
  }

  function handleDelete(id: string) {
    const nextProjects = projects.filter((project) => project.id !== id);
    syncProjects(nextProjects);

    if (activeProjectId === id) {
      resetForm();
    }
    setStatus("Project deleted locally.");
  }

  return (
    <PageContainer>
      <PageIntro
        title="Admin Dashboard"
        description="Create, edit, and manage projects directly in the browser using local storage."
      />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-slate-400">{status}</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => resetForm()}>
            <Plus className="mr-2 size-4" />
            Add new project
          </Button>
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Projects"
          value={String(projects.length)}
          icon={<LayoutDashboard className="size-4 text-accent" />}
        />
        <MetricCard
          label="Featured"
          value={String(projects.filter((project) => project.featured).length)}
          icon={<Star className="size-4 text-accent" />}
        />
        <MetricCard
          label="Published"
          value={String(projects.filter((project) => project.published).length)}
          icon={<Workflow className="size-4 text-accent" />}
        />
        <MetricCard
          label="Skills fields"
          value={String(5)}
          icon={<PencilRuler className="size-4 text-accent" />}
        />
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">Project manager</h2>
            <Workflow className="size-4 text-accent" />
          </div>

          <div className="mt-6 space-y-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 md:grid-cols-[1fr_auto]"
              >
                <div>
                  <p className="font-medium text-white">{project.title || "Untitled project"}</p>
                  <p className="text-sm text-slate-400">
                    {project.category} · {project.published ? "Published" : "Draft"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => resetForm(project)}>
                    Edit
                  </Button>
                  <Button variant="ghost" onClick={() => handleDelete(project.id)}>
                    <Trash2 className="mr-2 size-4" />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-white">
              {activeProject ? "Edit project" : "Create project"}
            </h2>
            <Button variant="ghost" onClick={handleSave}>
              <Save className="mr-2 size-4" />
              Save
            </Button>
          </div>

          <div className="mt-5 grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                value={projectForm.title}
                onChange={(event) =>
                  setProjectForm((current) => ({
                    ...current,
                    title: event.target.value,
                    slug: slugify(event.target.value)
                  }))
                }
                placeholder="Project title"
              />
              <Input
                value={projectForm.category}
                onChange={(event) =>
                  setProjectForm((current) => ({
                    ...current,
                    category: event.target.value as Category
                  }))
                }
                placeholder="Category"
              />
            </div>
            <Input
              value={projectForm.coverImage}
              onChange={(event) =>
                setProjectForm((current) => ({ ...current, coverImage: event.target.value }))
              }
              placeholder="Cover image URL"
            />
            <Input
              value={projectForm.summary}
              onChange={(event) =>
                setProjectForm((current) => ({ ...current, summary: event.target.value }))
              }
              placeholder="Short summary"
            />
            <Textarea
              value={projectForm.description}
              onChange={(event) =>
                setProjectForm((current) => ({ ...current, description: event.target.value }))
              }
              placeholder="Project description"
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Input
                value={projectForm.year}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, year: event.target.value }))
                }
                placeholder="Year"
              />
              <Input
                value={projectForm.heroLabel}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, heroLabel: event.target.value }))
                }
                placeholder="Hero label"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Textarea
                value={projectForm.tags}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, tags: event.target.value }))
                }
                placeholder="Tags, one per line"
              />
              <Textarea
                value={projectForm.tools}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, tools: event.target.value }))
                }
                placeholder="Tools, one per line"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Textarea
                value={projectForm.metrics}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, metrics: event.target.value }))
                }
                placeholder="Metrics, one per line"
              />
              <Textarea
                value={projectForm.gallery}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, gallery: event.target.value }))
                }
                placeholder="Gallery URLs, one per line"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Textarea
                value={projectForm.research}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, research: event.target.value }))
                }
                placeholder="Research, one per line"
              />
              <Textarea
                value={projectForm.personas}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, personas: event.target.value }))
                }
                placeholder="Personas, one per line"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Textarea
                value={projectForm.wireframes}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, wireframes: event.target.value }))
                }
                placeholder="Wireframes, one per line"
              />
              <Textarea
                value={projectForm.results}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, results: event.target.value }))
                }
                placeholder="Results, one per line"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Input
                value={projectForm.seo.title}
                onChange={(event) =>
                  setProjectForm((current) => ({
                    ...current,
                    seo: { ...current.seo, title: event.target.value }
                  }))
                }
                placeholder="SEO title"
              />
              <Input
                value={projectForm.seo.description}
                onChange={(event) =>
                  setProjectForm((current) => ({
                    ...current,
                    seo: { ...current.seo, description: event.target.value }
                  }))
                }
                placeholder="SEO description"
              />
            </div>

            <Textarea
              value={projectForm.seoKeywords}
              onChange={(event) =>
                setProjectForm((current) => ({ ...current, seoKeywords: event.target.value }))
              }
              placeholder="SEO keywords, one per line"
            />

            <div className="flex flex-wrap gap-6 text-sm text-slate-300">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={projectForm.featured}
                  onChange={(event) =>
                    setProjectForm((current) => ({ ...current, featured: event.target.checked }))
                  }
                />
                Featured
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={projectForm.published}
                  onChange={(event) =>
                    setProjectForm((current) => ({ ...current, published: event.target.checked }))
                  }
                />
                Published
              </label>
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-slate-400">
                {activeProject ? `Editing: ${activeProject.title}` : "Start a new project entry."}
              </p>
              <Button onClick={handleSave}>
                <Save className="mr-2 size-4" />
                {activeProject ? "Update project" : "Create project"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
