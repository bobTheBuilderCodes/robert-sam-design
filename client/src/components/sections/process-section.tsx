import { SectionHeading } from "../ui/section-heading";

const steps = [
  {
    title: "Discover",
    text: "Research, stakeholder interviews, journey mapping, and opportunity framing."
  },
  {
    title: "Shape",
    text: "Information architecture, wireframes, interaction models, and rapid design reviews."
  },
  {
    title: "Refine",
    text: "Visual systems, motion, responsive tuning, and documentation for seamless handoff."
  }
];

export function ProcessSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Process"
        title="A calm design process for complex digital products."
        description="The workflow favors clarity early, stronger alignment midstream, and premium polish when it matters most."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl"
          >
            <p className="text-sm text-accent">0{index + 1}</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">{step.title}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
