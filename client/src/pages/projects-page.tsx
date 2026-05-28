import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getProjects } from "../lib/api";
import { Category, Project } from "../types";
import { ProjectCard } from "../components/ui/project-card";
import { Input } from "../components/ui/field";
import { PageContainer } from "../components/layout/page-container";
import { PageIntro } from "../components/layout/page-intro";

const categories: Category[] = [
  "Mobile Apps",
  "Dashboards",
  "Fintech",
  "Real Estate",
  "SaaS",
  "Branding"
];

export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");

  useEffect(() => {
    void getProjects().then((data) => setProjects(data.filter((project) => project.published)));
  }, []);

  const availableCategories = useMemo(() => {
    const presentCategories = categories.filter((category) =>
      projects.some((project) => project.category === category)
    );

    return ["All", ...presentCategories] as Array<Category | "All">;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" ? true : project.category === activeCategory;
      const query = search.toLowerCase();
      const matchesSearch =
        project.title.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.tags.join(" ").toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, projects, search]);

  return (
    <PageContainer>
      <PageIntro
        title="All projects"
        description="Browse case studies across SaaS, dashboards, fintech, real estate, and visual brand systems."
      />

      <div className="mt-10 flex flex-col gap-5 rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search projects, tags, or categories"
            className="pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          {availableCategories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                activeCategory === category
                  ? "bg-white text-slate-950"
                  : "border border-white/10 bg-white/5 text-slate-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] p-8 text-sm text-slate-400">
          No projects match this filter yet.
        </div>
      )}
    </PageContainer>
  );
}
