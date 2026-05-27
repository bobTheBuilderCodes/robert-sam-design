import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProject } from "../lib/api";
import { Project } from "../types";
import { Chip } from "../components/ui/chip";
import { PageContainer } from "../components/layout/page-container";

function SectionBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
      <h2 className="text-2xl font-semibold text-white">{title}</h2>
      <div className="mt-4 space-y-3 text-slate-300">
        {items.map((item) => (
          <p key={item} className="leading-7">
            {item}
          </p>
        ))}
      </div>
    </section>
  );
}

export function CaseStudyPage() {
  const { slug = "" } = useParams();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    void getProject(slug).then(setProject);
  }, [slug]);

  if (!project) {
    return <div className="px-6 py-24 text-slate-300">Loading case study...</div>;
  }

  return (
    <PageContainer className="py-12">
      <div className="space-y-8">
        <div className="space-y-5">
          <Chip>{project.heroLabel}</Chip>
          <h1 className="font-display text-5xl font-semibold tracking-tight text-white md:text-6xl">
            {project.title}
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-300">{project.description}</p>
          <div className="flex flex-wrap gap-3">
            {project.tags.map((tag) => (
              <Chip key={tag}>{tag}</Chip>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[36px] border border-white/10">
          <img src={project.coverImage} alt={project.title} className="h-[420px] w-full object-cover" />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Problem statement</p>
            <p className="mt-4 leading-7 text-slate-200">{project.problem}</p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Results</p>
            <div className="mt-4 space-y-3 text-slate-200">
              {project.metrics.map((metric) => (
                <p key={metric}>{metric}</p>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Tools used</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {project.tools.map((tool) => (
                <Chip key={tool}>{tool}</Chip>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <SectionBlock title="Research process" items={project.research} />
          <SectionBlock title="User personas" items={project.personas} />
          <SectionBlock title="Wireframes" items={project.wireframes} />
          <SectionBlock title="Results & outcomes" items={project.results} />
        </div>

        <section>
          <h2 className="text-2xl font-semibold text-white">Responsive gallery</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {project.gallery.map((image) => (
              <div
                key={image}
                className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04]"
              >
                <img src={image} alt={project.title} className="h-72 w-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageContainer>
  );
}
