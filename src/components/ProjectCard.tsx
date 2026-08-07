import Link from "next/link";
import ProjectCover from "./ProjectCover";
import Reveal from "./Reveal";
import type { Project } from "@/content/types";

interface ProjectCardProps {
  project: Project;
  locale: string;
  index: number;
}

export default function ProjectCard({ project, locale, index }: ProjectCardProps) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <Link href={`/${locale}/projects/${project.slug}`} className="card group flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
            <ProjectCover variant={project.coverImage.src} index={index} className="h-full w-full" alt={project.coverImage.alt} />
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-copper-dark">
                {tag}
              </span>
            ))}
          </div>
          <h2 className="mt-3 font-display text-xl font-medium text-ink">{project.title}</h2>
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">{project.summary}</p>
          <div className="mt-5 flex items-center justify-between border-t border-line pt-4 font-mono text-xs uppercase tracking-[0.1em] text-ink-faint">
            <span>{project.location}</span>
            <span>{project.period}</span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
