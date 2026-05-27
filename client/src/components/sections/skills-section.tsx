import { SectionHeading } from "../ui/section-heading";
import { SiteContent } from "../../types";

export function SkillsSection({ skills }: { skills: SiteContent["skills"] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Capabilities"
        title="A system-first designer with an eye for product momentum."
        description="From discovery to launch polish, the process stays focused on usability, storytelling, and scalable craft."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {skills.map((group) => (
          <div
            key={group.title}
            className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-panel backdrop-blur-xl"
          >
            <h3 className="text-xl font-semibold text-white">{group.title}</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
