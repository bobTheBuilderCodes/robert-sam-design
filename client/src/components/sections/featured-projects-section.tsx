import { Link } from "react-router-dom";
import { Project } from "../../types";
import { SectionHeading } from "../ui/section-heading";
import { ProjectCard } from "../ui/project-card";

export function FeaturedProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Selected Work"
          title="Case studies designed to feel as sharp as the products themselves."
          description="Each project balances product thinking, crisp interface design, and measurable business outcomes."
        />
        <Link to="/projects" className="text-sm text-slate-300 transition hover:text-white">
          Browse all projects
        </Link>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
