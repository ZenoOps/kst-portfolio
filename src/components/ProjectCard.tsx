import { ArrowUpRight, Github, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  title: string;
  icon: LucideIcon;
  description: string;
  githubUrl: string;
  diagram: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

const projectAction = "h-11 rounded-xl bg-gradient-to-r px-3 sm:px-4 font-semibold " +
  "shadow-[0_0_18px] transition-shadow hover:brightness-110";

export const ProjectCard = ({ title, icon: Icon, description, githubUrl, diagram }: ProjectCardProps) => (
  <article className="rounded-2xl border border-white/10 bg-card/90 p-4 shadow-xl sm:rounded-[20px] sm:p-7">
    <div className="mb-5 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="max-w-2xl">
        <h3 className="flex items-center gap-3 text-xl font-bold tracking-tight sm:text-2xl">
          <Icon className="shrink-0 text-primary" aria-hidden="true" />
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">{description}</p>
      </div>
      <div className="flex flex-col gap-3 min-[380px]:flex-row lg:shrink-0">
        <Button asChild className={`${projectAction} from-sky-300 to-purple-300 shadow-sky-400/25 hover:shadow-sky-400/45`}>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source code for ${title}`}>
            <Github aria-hidden="true" />
            Source code
          </a>
        </Button>
        <Button asChild className={`${projectAction} from-emerald-300 to-teal-400 shadow-emerald-400/25 hover:shadow-emerald-400/45`}>
          <a href={diagram.src} target="_blank" rel="noopener noreferrer" aria-label={`Full diagram for ${title}`}>
            Full diagram <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      </div>
    </div>
    <a
      href={diagram.src}
      target="_blank"
      rel="noopener noreferrer"
      className="block cursor-zoom-in overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-primary"
    >
      <img {...diagram} loading="lazy" className="w-full" />
    </a>
  </article>
);
