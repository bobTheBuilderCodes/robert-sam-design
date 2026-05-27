import { useEffect, useMemo, useState } from "react";
import { getProjects } from "../lib/api";
import { Category, Project } from "../types";
import { ProjectCard } from "../components/ui/project-card";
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

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </PageContainer>
  );
}
