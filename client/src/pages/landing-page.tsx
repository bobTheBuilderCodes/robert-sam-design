import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Chip } from "../components/ui/chip";
import { PageContainer } from "../components/layout/page-container";
import { getProjects, getSiteContent } from "../lib/api";
import { Project, SiteContent } from "../types";

function SelectedProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07]"
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={project.coverImage}
          alt={project.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <Chip>{project.category}</Chip>
          <Chip>{project.tags[0] ?? project.category}</Chip>
        </div>
        <div className="mt-5">
          <h3 className="text-xl font-semibold text-white">{project.title}</h3>
        </div>
      </div>
    </Link>
  );
}

export function LandingPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [content, setContent] = useState<SiteContent | null>(null);

  useEffect(() => {
    void Promise.all([getProjects(), getSiteContent()]).then(([projectData, siteData]) => {
      const selectedProjects = projectData
        .filter((project) => project.published)
        .sort((left, right) => {
          if (left.featured !== right.featured) {
            return Number(right.featured) - Number(left.featured);
          }

          return left.sortOrder - right.sortOrder;
        })
        .slice(0, 3);

      setProjects(selectedProjects);
      setContent(siteData);
    });
  }, []);

  if (!content) {
    return <div className="px-6 py-24 text-slate-300">Loading portfolio...</div>;
  }

  const marqueeTestimonials = [...content.testimonials, ...content.testimonials];

  return (
    <PageContainer className="py-8" innerClassName="flex max-w-6xl flex-col">
        <div className="rounded-[34px] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(125,211,252,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.18),transparent_28%),linear-gradient(135deg,rgba(17,24,39,0.96),rgba(37,99,235,0.18)_55%,rgba(76,29,149,0.28))] px-6 py-7 text-center text-white shadow-[0_25px_80px_rgba(8,17,31,0.32)] md:px-10 md:py-9">
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="flex items-center justify-center">
              <p className="text-lg font-medium text-slate-100 md:text-2xl">
                Hi! I&apos;m {content.hero.name}
              </p>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-3xl font-semibold leading-[0.95] tracking-tight md:text-5xl xl:text-6xl">
                Product Designer/Manager
              </h1>
              <p className="mx-auto max-w-3xl text-base leading-8 text-slate-200 md:text-xl">
                {content.hero.intro}
              </p>
            </div>
          </div>

          <div className="testimonial-marquee mt-8 border-t border-white/10 pt-6">
            <div className="testimonial-track gap-4">
              {marqueeTestimonials.map((item, index) => (
                <article
                  key={`${item.id}-${index}`}
                  className="w-[280px] shrink-0 rounded-[24px] border border-white/10 bg-white/[0.07] p-4 text-left backdrop-blur-xl md:w-[340px]"
                >
                  <p className="text-sm leading-6 text-slate-100">{item.quote}</p>
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-white">{item.name}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-300">
                      {item.role} · {item.company}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                Recent Projects
              </h2>
            </div>
            <Link to="/projects" className="shrink-0">
              <Button variant="secondary">
                View all projects
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {projects.map((project) => (
              <SelectedProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
    </PageContainer>
  );
}
