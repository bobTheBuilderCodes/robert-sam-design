import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Project } from "../../types";
import { Chip } from "./chip";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-panel backdrop-blur-xl"
    >
      <Link to={`/projects/${project.slug}`} className="block">
        <div className="relative h-40 overflow-hidden">
          <img
            src={project.coverImage}
            alt={project.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
        </div>
        <div className="space-y-4 p-6">
          <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
            <Chip>{project.tags[0] ?? project.category}</Chip>
          </div>
          <div className="space-y-2">
            <p className="text-sm leading-6 text-slate-300">{project.summary}</p>
          </div>
          <div className="flex items-center justify-between text-sm text-white">
            <span>Read case study</span>
            <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
