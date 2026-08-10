import { featuredProjects, otherProjects } from "./projectsData";
import Reveal from "../Reveal";

export default function ProjectsHero() {
  const total = featuredProjects.length + otherProjects.length;

  return (
    <section className="relative overflow-hidden pt-16 pb-12">
      {/* Drifting background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-blob absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-400/30 dark:bg-indigo-600/20 blur-3xl" />
        <div
          className="animate-blob absolute top-10 right-0 h-80 w-80 rounded-full bg-fuchsia-400/25 dark:bg-fuchsia-600/20 blur-3xl"
          style={{ animationDelay: "4s" }}
        />
        <div
          className="animate-blob absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-cyan-400/25 dark:bg-cyan-500/15 blur-3xl"
          style={{ animationDelay: "8s" }}
        />
      </div>

      <div className="container mx-auto px-4 text-center">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-400 mb-3">
            My Work
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.2] pb-3 animate-gradient bg-gradient-to-r from-slate-900 via-indigo-700 to-fuchsia-600 dark:from-white dark:via-indigo-200 dark:to-fuchsia-300 bg-clip-text text-transparent">
            Imagination Trumps Knowledge!
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 text-lg">
            A collection of projects spanning web development, machine
            learning and generative AI — from production platforms to research
            experiments.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
