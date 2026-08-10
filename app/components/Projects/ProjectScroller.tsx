"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Github, ArrowUpRight } from "lucide-react";
import { otherProjects } from "./projectsData";

export default function ProjectScroller() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateArrows = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, []);

  const scrollByCards = (direction: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white whitespace-nowrap">
            More Projects
          </h2>
          <span className="h-px flex-1 bg-gradient-to-r from-fuchsia-500/60 to-transparent" />

          {/* Arrow controls */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scrollByCards(-1)}
              disabled={atStart}
              aria-label="Scroll left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 dark:border-white/20 text-slate-700 dark:text-slate-200 transition hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scrollByCards(1)}
              disabled={atEnd}
              aria-label="Scroll right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 dark:border-white/20 text-slate-700 dark:text-slate-200 transition hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal scroller */}
      <div className="relative">
        {/* Edge fades */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-[#f5f3ff] dark:from-[#0b1020] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-[#f5f3ff] dark:from-[#0b1020] to-transparent" />

        <div
          ref={trackRef}
          onScroll={updateArrows}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-4 sm:px-8 pb-4"
        >
          {otherProjects.map((project) => (
            <article
              key={project.id}
              className="group relative w-[280px] sm:w-[330px] flex-shrink-0 snap-start"
            >
              {/* Hover glow */}
              <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-fuchsia-500 via-indigo-500 to-cyan-500 opacity-0 blur transition duration-500 group-hover:opacity-60" />

              <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-1.5">
                {/* Screenshot */}
                <div className="relative h-40 w-full overflow-hidden bg-slate-100 dark:bg-white/5">
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="330px"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-fuchsia-600 dark:text-fuchsia-400 mb-1">
                    {project.tagline}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 dark:bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-white transition hover:text-indigo-600 dark:hover:text-indigo-400"
                    >
                      <Github size={16} />
                      View Code
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <p className="container mx-auto px-4 mt-2 text-center text-xs text-slate-400 dark:text-slate-500 sm:hidden">
        Swipe to explore →
      </p>
    </section>
  );
}
