import { SectionHeading } from "../ui/section-heading";
import { SiteContent } from "../../types";

export function ExperienceSection({ timeline }: { timeline: SiteContent["timeline"] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Experience"
        title="A timeline shaped by product work, systems thinking, and launch pressure."
        description="The portfolio is grounded in hands-on product design work across fintech, SaaS, and growth-stage digital teams."
      />
      <div className="mt-12 space-y-5">
        {timeline.map((item) => (
          <div
            key={item.id}
            className="grid gap-4 rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl lg:grid-cols-[220px_1fr]"
          >
            <p className="text-sm uppercase tracking-[0.22em] text-accent">{item.period}</p>
            <div>
              <h3 className="text-xl font-semibold text-white">
                {item.title} <span className="text-slate-400">@ {item.company}</span>
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
