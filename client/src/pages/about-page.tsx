import { ArrowUpRight, BadgeCheck, BriefcaseBusiness } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getSiteContent } from "../lib/api";
import { SiteContent } from "../types";
import { PageContainer } from "../components/layout/page-container";
import { PageIntro } from "../components/layout/page-intro";

const LINKEDIN_URL = "https://www.linkedin.com/in/robert-s-8498b21a7/";
const CERTIFICATIONS_URL =
  "https://drive.google.com/drive/folders/1aa4QKBXmPa5-V0pvVR6usS2ntd1PVJ2U";

function parseStartYear(period: string) {
  const match = period.match(/\d{4}/);
  return match ? Number(match[0]) : new Date().getFullYear();
}

export function AboutPage() {
  const [content, setContent] = useState<SiteContent | null>(null);

  useEffect(() => {
    void getSiteContent().then(setContent);
  }, []);

  const yearsOfExperience = useMemo(() => {
    if (!content?.timeline.length) {
      return "5+";
    }

    const earliestYear = Math.min(...content.timeline.map((item) => parseStartYear(item.period)));
    const currentYear = new Date().getFullYear();
    return `${Math.max(currentYear - earliestYear, 1)}+`;
  }, [content]);

  const orderedTimeline = useMemo(() => {
    if (!content?.timeline.length) {
      return [];
    }

    return [...content.timeline].reverse();
  }, [content]);

  if (!content) {
    return <div className="px-6 py-24 text-slate-300">Loading journey...</div>;
  }
  return (
    <PageContainer>
      <div className="max-w-3xl">
        <PageIntro
          title="My Career Journey"
          description="A steady progression from UI/UX craft into stronger product ownership, delivery coordination, and design leadership through real client and enterprise product work."
        />

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-200">
            {yearsOfExperience} years of experience
          </div>
          <a
            href={CERTIFICATIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-200 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
          >
            <BadgeCheck className="size-4 text-accent" />
            Certifications
            <ArrowUpRight className="size-4 text-slate-400" />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
          >
            LinkedIn profile
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>

      <div className="mt-14">
        <div className="mb-8 flex items-center gap-3">
          <BriefcaseBusiness className="size-5 text-accent" />
          <h2 className="text-2xl font-semibold text-white">Career sequence</h2>
        </div>

        <div className="space-y-10">
          {orderedTimeline.map((item, index) => (
            <div key={item.id} className="grid gap-4 md:grid-cols-[140px_1fr]">
              <div className="pt-1">
                <p className="text-sm uppercase tracking-[0.24em] text-accent">{item.period}</p>
              </div>

              <div className="relative pl-8">
                <span className="absolute left-0 top-2 h-3 w-3 rounded-full bg-accent shadow-[0_0_0_6px_rgba(125,211,252,0.08)]" />
                {index < orderedTimeline.length - 1 ? (
                  <span className="absolute left-[5px] top-5 h-[calc(100%+2rem)] w-px bg-white/10" />
                ) : null}
                <p className="text-xl font-semibold text-white">{item.title}</p>
                <p className="mt-1 text-sm uppercase tracking-[0.18em] text-slate-500">
                  {item.company}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">{item.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
