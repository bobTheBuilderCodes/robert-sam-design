import { ReactNode, useEffect, useState } from "react";
import { LayoutDashboard, MessageSquareQuote, PencilRuler, Star, Workflow } from "lucide-react";
import {
  createAdminProject,
  deleteAdminProject,
  getProjects,
  getSiteContent,
  updateAdminProject,
  updateAdminSiteContent
} from "../lib/api";
import { Project, SiteContent } from "../types";
import { Button } from "../components/ui/button";
import { Input, Textarea } from "../components/ui/field";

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

function linesToArray(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function arrayToLines(items: string[]) {
  return items.join("\n");
}

function toProjectForm(project?: Project) {
  return {
    id: project?.id ?? "",
    title: project?.title ?? "",
    category: project?.category ?? "SaaS",
    summary: project?.summary ?? "",
    description: project?.description ?? "",
    coverImage: project?.coverImage ?? "",
    year: project?.year ?? "",
    heroLabel: project?.heroLabel ?? "",
    featured: project?.featured ?? false,
    published: project?.published ?? false,
    tags: arrayToLines(project?.tags ?? []),
    tools: arrayToLines(project?.tools ?? []),
    metrics: arrayToLines(project?.metrics ?? []),
    gallery: arrayToLines(project?.gallery ?? []),
    problem: project?.problem ?? "",
    research: arrayToLines(project?.research ?? []),
    personas: arrayToLines(project?.personas ?? []),
    wireframes: arrayToLines(project?.wireframes ?? []),
    results: arrayToLines(project?.results ?? []),
    seoTitle: project?.seo.title ?? "",
    seoDescription: project?.seo.description ?? "",
    seoKeywords: arrayToLines(project?.seo.keywords ?? []),
    sortOrder: String(project?.sortOrder ?? 0)
  };
}

function fromProjectForm(form: ReturnType<typeof toProjectForm>): Project {
  return {
    id: form.id || crypto.randomUUID(),
    slug: "",
    title: form.title,
    category: form.category as Project["category"],
    summary: form.summary,
    description: form.description,
    featured: form.featured,
    published: form.published,
    coverImage: form.coverImage,
    gallery: linesToArray(form.gallery),
    tags: linesToArray(form.tags),
    year: form.year,
    metrics: linesToArray(form.metrics),
    tools: linesToArray(form.tools),
    heroLabel: form.heroLabel,
    seo: {
      title: form.seoTitle,
      description: form.seoDescription,
      keywords: linesToArray(form.seoKeywords)
    },
    problem: form.problem,
    research: linesToArray(form.research),
    personas: linesToArray(form.personas),
    wireframes: linesToArray(form.wireframes),
    results: linesToArray(form.results),
    sortOrder: Number(form.sortOrder) || 0
  };
}

export function AdminDashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [projectForm, setProjectForm] = useState(toProjectForm());
  const [heroForm, setHeroForm] = useState({
    name: "",
    title: "",
    intro: "",
    availability: ""
  });
  const [seoForm, setSeoForm] = useState({
    title: "",
    description: "",
    keywords: ""
  });
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [projectStatus, setProjectStatus] = useState("");
  const [siteStatus, setSiteStatus] = useState("");

  useEffect(() => {
    void Promise.all([getProjects(), getSiteContent()]).then(([projectData, siteData]) => {
      setProjects(projectData);
      setContent(siteData);
      setHeroForm(siteData.hero);
      setSeoForm({
        title: siteData.seo?.title ?? "Robert Sam | Product Designer",
        description:
          siteData.seo?.description ?? "Premium portfolio website for a UI/UX designer.",
        keywords: arrayToLines(siteData.seo?.keywords ?? [])
      });
    });
  }, []);

  function resetProjectForm() {
    setActiveProjectId(null);
    setProjectForm(toProjectForm());
    setProjectStatus("");
  }

  function startEditingProject(project: Project) {
    setActiveProjectId(project.id);
    setProjectForm(toProjectForm(project));
    setProjectStatus("");
  }

  async function handleProjectSubmit() {
    const payload = fromProjectForm(projectForm);
    setProjectStatus(activeProjectId ? "Saving changes..." : "Creating project...");

    try {
      const savedProject = activeProjectId
        ? await updateAdminProject(activeProjectId, payload)
        : await createAdminProject(payload);

      setProjects((current) => {
        const existing = current.some((project) => project.id === savedProject.id);
        const next = existing
          ? current.map((project) => (project.id === savedProject.id ? savedProject : project))
          : [savedProject, ...current];

        return next.sort((left, right) => left.sortOrder - right.sortOrder);
      });

      setActiveProjectId(savedProject.id);
      setProjectForm(toProjectForm(savedProject));
      setProjectStatus(activeProjectId ? "Project updated." : "Project created.");
    } catch (error) {
      setProjectStatus("Could not save project.");
    }
  }

  async function handleDeleteProject(id: string) {
    const shouldDelete = window.confirm("Delete this project permanently?");

    if (!shouldDelete) {
      return;
    }

    try {
      await deleteAdminProject(id);
      setProjects((current) => current.filter((project) => project.id !== id));

      if (activeProjectId === id) {
        resetProjectForm();
      }
    } catch (error) {
      setProjectStatus("Could not delete project.");
    }
  }

  async function handleSaveSiteContent(section: "hero" | "seo") {
    if (!content) {
      return;
    }

    const nextContent: SiteContent = {
      ...content,
      hero: heroForm,
      seo: {
        title: seoForm.title,
        description: seoForm.description,
        keywords: linesToArray(seoForm.keywords)
      }
    };

    setSiteStatus(section === "hero" ? "Saving homepage content..." : "Saving SEO settings...");

    try {
      const savedContent = await updateAdminSiteContent(nextContent);
      setContent(savedContent);
      setSiteStatus(section === "hero" ? "Homepage content updated." : "SEO settings updated.");
    } catch (error) {
      setSiteStatus("Could not save site settings.");
    }
  }

  if (!content) {
    return <div className="px-6 py-20 text-slate-300">Loading admin dashboard...</div>;
  }

  return (
    <section className="h-full overflow-y-auto px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-accent">Dashboard</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white">
            Manage content without touching code
          </h1>
        </div>
        <Button onClick={resetProjectForm}>Add new project</Button>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Projects" value={String(projects.length)} icon={<LayoutDashboard className="size-4 text-accent" />} />
        <MetricCard
          label="Featured projects"
          value={String(projects.filter((project) => project.featured).length)}
          icon={<Star className="size-4 text-accent" />}
        />
        <MetricCard
          label="Testimonials"
          value={String(content.testimonials.length)}
          icon={<MessageSquareQuote className="size-4 text-accent" />}
        />
        <MetricCard
          label="Skill groups"
          value={String(content.skills.length)}
          icon={<PencilRuler className="size-4 text-accent" />}
        />
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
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
                  <p className="font-medium text-white">{project.title}</p>
                  <p className="text-sm text-slate-400">
                    {project.category} · {project.published ? "Published" : "Draft"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => startEditingProject(project)}>
                    Edit
                  </Button>
                  <Button variant="ghost" onClick={() => void handleDeleteProject(project.id)}>
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-white">
                {activeProjectId ? "Edit project" : "Create project"}
              </h2>
              {activeProjectId ? (
                <button
                  type="button"
                  onClick={resetProjectForm}
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Clear form
                </button>
              ) : null}
            </div>
            <div className="mt-5 grid gap-4">
              <Input
                value={projectForm.title}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, title: event.target.value }))
                }
                placeholder="Project title"
              />
              <Input
                value={projectForm.category}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, category: event.target.value }))
                }
                placeholder="Category"
              />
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
              <Textarea
                value={projectForm.problem}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, problem: event.target.value }))
                }
                placeholder="Problem statement"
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
                  placeholder="Results metrics, one per line"
                />
                <Textarea
                  value={projectForm.gallery}
                  onChange={(event) =>
                    setProjectForm((current) => ({ ...current, gallery: event.target.value }))
                  }
                  placeholder="Gallery image URLs, one per line"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Textarea
                  value={projectForm.research}
                  onChange={(event) =>
                    setProjectForm((current) => ({ ...current, research: event.target.value }))
                  }
                  placeholder="Research notes, one per line"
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
                  placeholder="Wireframe notes, one per line"
                />
                <Textarea
                  value={projectForm.results}
                  onChange={(event) =>
                    setProjectForm((current) => ({ ...current, results: event.target.value }))
                  }
                  placeholder="Outcome notes, one per line"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  value={projectForm.seoTitle}
                  onChange={(event) =>
                    setProjectForm((current) => ({ ...current, seoTitle: event.target.value }))
                  }
                  placeholder="SEO title"
                />
                <Input
                  value={projectForm.sortOrder}
                  onChange={(event) =>
                    setProjectForm((current) => ({ ...current, sortOrder: event.target.value }))
                  }
                  placeholder="Sort order"
                />
              </div>
              <Textarea
                value={projectForm.seoDescription}
                onChange={(event) =>
                  setProjectForm((current) => ({ ...current, seoDescription: event.target.value }))
                }
                placeholder="SEO description"
              />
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
                  Featured on homepage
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
                <p className="text-sm text-slate-400">{projectStatus || "Ready to save changes."}</p>
                <Button onClick={() => void handleProjectSubmit()}>
                  {activeProjectId ? "Save project" : "Create project"}
                </Button>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Homepage settings</h2>
            <div className="mt-5 grid gap-4">
              <Input
                value={heroForm.name}
                onChange={(event) =>
                  setHeroForm((current) => ({ ...current, name: event.target.value }))
                }
                placeholder="Hero name"
              />
              <Input
                value={heroForm.title}
                onChange={(event) =>
                  setHeroForm((current) => ({ ...current, title: event.target.value }))
                }
                placeholder="Hero title"
              />
              <Input
                value={heroForm.availability}
                onChange={(event) =>
                  setHeroForm((current) => ({ ...current, availability: event.target.value }))
                }
                placeholder="Availability label"
              />
              <Textarea
                value={heroForm.intro}
                onChange={(event) =>
                  setHeroForm((current) => ({ ...current, intro: event.target.value }))
                }
                placeholder="Hero intro"
              />
              <Button onClick={() => void handleSaveSiteContent("hero")}>Save hero content</Button>
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">SEO metadata</h2>
            <div className="mt-5 grid gap-4">
              <Input
                placeholder="Meta title"
                value={seoForm.title}
                onChange={(event) =>
                  setSeoForm((current) => ({ ...current, title: event.target.value }))
                }
              />
              <Textarea
                placeholder="Meta description"
                value={seoForm.description}
                onChange={(event) =>
                  setSeoForm((current) => ({ ...current, description: event.target.value }))
                }
              />
              <Textarea
                placeholder="Meta keywords, one per line"
                value={seoForm.keywords}
                onChange={(event) =>
                  setSeoForm((current) => ({ ...current, keywords: event.target.value }))
                }
              />
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-slate-400">
                  {siteStatus || "Site content updates will persist to MongoDB."}
                </p>
                <Button onClick={() => void handleSaveSiteContent("seo")}>Update metadata</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
