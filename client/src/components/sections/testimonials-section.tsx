import { SectionHeading } from "../ui/section-heading";
import { SiteContent } from "../../types";

export function TestimonialsSection({
  testimonials
}: {
  testimonials: SiteContent["testimonials"];
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Testimonials"
        title="What collaborators say after the launch dust settles."
        description="The goal is not just attractive work. It is trust, clarity, and momentum for the teams behind the product."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {testimonials.map((item) => (
          <blockquote
            key={item.id}
            className="rounded-[28px] border border-white/10 bg-white/[0.04] p-8 shadow-panel backdrop-blur-xl"
          >
            <p className="text-lg leading-8 text-slate-200">&ldquo;{item.quote}&rdquo;</p>
            <footer className="mt-8">
              <p className="font-semibold text-white">{item.name}</p>
              <p className="text-sm text-slate-400">
                {item.role}, {item.company}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
