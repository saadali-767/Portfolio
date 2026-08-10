import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import { featuredProjects, type Project } from "./projectsData";

function ProjectLogo({ project }: { project: Project }) {
  const imgClass = "h-20 w-20 object-contain transition-transform duration-500 group-hover:scale-110";

  if (!project.logo) return null;

  return project.logoDark ? (
    <>
      <Image
        src={project.logo}
        alt={project.title}
        width={120}
        height={120}
        unoptimized
        className={`${imgClass} block dark:hidden`}
      />
      <Image
        src={project.logoDark}
        alt={project.title}
        width={120}
        height={120}
        unoptimized
        className={`${imgClass} hidden dark:block`}
      />
    </>
  ) : (
    <Image
      src={project.logo}
      alt={project.title}
      width={120}
      height={120}
      unoptimized
      className={imgClass}
    />
  );
}

export default function FeaturedGrid() {
  return (
    <section className="container mx-auto px-4 py-12">
      <Reveal>
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white whitespace-nowrap">
            Featured Projects
          </h2>
          <span className="h-px flex-1 bg-gradient-to-r from-indigo-500/60 to-transparent" />
        </div>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2">
        {featuredProjects.map((project, i) => {
          const card = (
            <div className="group relative h-full">
              {/* Animated glow border on hover */}
              <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-500 opacity-0 blur transition duration-500 group-hover:opacity-70" />

              <div className="relative flex h-full flex-col rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm p-7 transition-transform duration-500 group-hover:-translate-y-1.5">
                {/* Logo + tagline */}
                <div className="flex items-center gap-5 mb-5">
                  <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-2xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 shadow-sm">
                    <ProjectLogo project={project} />
                  </div>

                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-1">
                      {project.tagline}
                    </p>
                    <h3 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
                      {project.title}
                      {project.liveUrl && (
                        <ArrowUpRight
                          size={20}
                          className="text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-indigo-500"
                        />
                      )}
                    </h3>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="mt-auto flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-500/20"
                    >
                      {tag}
                    </span>
                  ))}

                  {!project.liveUrl && (
                    <span className="rounded-full border border-dashed border-slate-300 dark:border-white/20 px-3 py-1 text-xs font-medium text-slate-400 dark:text-slate-500">
                      Coming soon
                    </span>
                  )}
                </div>
              </div>
            </div>
          );

          return (
            <Reveal key={project.id} delay={i * 120} className="h-full">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title}`}
                  className="block h-full"
                >
                  {card}
                </a>
              ) : (
                card
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
