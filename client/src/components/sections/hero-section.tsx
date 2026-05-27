import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { Chip } from "../ui/chip";
import { fadeUp, stagger } from "../../lib/motion";
import { SiteContent } from "../../types";

export function HeroSection({ hero }: { hero: SiteContent["hero"] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div className="space-y-8">
          <motion.div variants={fadeUp}>
            <Chip>{hero.availability}</Chip>
          </motion.div>
          <motion.div variants={fadeUp} className="space-y-6">
            <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[0.95] tracking-tight text-white md:text-7xl">
              Crafting intuitive digital products with high-trust visual systems.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              {hero.intro}
            </p>
          </motion.div>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <Button>
              View projects
              <ArrowRight className="ml-2 size-4" />
            </Button>
            <Button variant="secondary">Book a discovery call</Button>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="grid gap-4 rounded-[32px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl md:grid-cols-3"
          >
            <div>
              <p className="text-sm text-slate-400">Name</p>
              <p className="mt-2 text-xl font-semibold">{hero.name}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Role</p>
              <p className="mt-2 text-xl font-semibold">{hero.title}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Focus</p>
              <p className="mt-2 text-xl font-semibold">SaaS, fintech, product systems</p>
            </div>
          </motion.div>
        </div>
        <motion.div
          variants={fadeUp}
          className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-sky-400/20 via-white/5 to-violet-500/20 p-6 shadow-glow"
        >
          <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6 backdrop-blur-xl">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Featured capability</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Design systems with narrative polish</h2>
              </div>
              <Sparkles className="size-5 text-accent" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                "Premium UI direction",
                "High-conviction case studies",
                "Figma-ready systems",
                "Responsive prototyping"
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-300">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 h-56 rounded-[24px] bg-[radial-gradient(circle_at_top_left,rgba(125,211,252,0.28),transparent_35%),linear-gradient(160deg,rgba(15,23,42,0.8),rgba(15,23,42,0.4))] p-5">
              <div className="flex h-full items-end justify-between rounded-[20px] border border-white/10 bg-white/5 p-5">
                <div>
                  <p className="text-sm text-slate-400">Latest launch</p>
                  <h3 className="mt-2 text-3xl font-semibold text-white">Zenith Pay</h3>
                </div>
                <div className="text-right text-sm text-slate-300">
                  <p>Onboarding</p>
                  <p>Analytics</p>
                  <p>Trust UX</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
