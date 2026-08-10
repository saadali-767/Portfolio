import { ExternalLink } from "lucide-react";

export default function ContentRight() {
  return (
    <div className="flex flex-col">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400 mb-3">
        Full Stack Developer &amp; AI Engineer
      </p>

      <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight bg-gradient-to-r from-slate-900 via-indigo-800 to-fuchsia-700 dark:from-white dark:via-indigo-200 dark:to-fuchsia-300 bg-clip-text text-transparent">
        Turning Your Creative Vision Into A Successful Reality
      </h1>

      <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 mt-4 leading-relaxed max-w-xl">
        As a full stack developer, I am dedicated to turning ideas into innovative
        web applications. Explore my latest projects and ideas, showcasing my
        expertise in Web Development and Artificial Intelligence.
      </p>

      {/* Buttons row */}
      <div className="flex items-center gap-4 mt-7 mb-10 sm:mb-0">
        {/* Resume button */}
        <a
          href="/resume.pdf"
          download="SaadAli_Resume.pdf"
          className="inline-flex w-fit items-center gap-2 px-5 py-2.5 rounded-full font-medium text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.03] transition"
        >
          Resume
          <ExternalLink size={18} />
        </a>

        {/* Contact button */}
        <a
          href="/#contact"
          className="inline-flex w-fit items-center gap-2 px-5 py-2.5 rounded-full font-medium border border-slate-300 dark:border-white/20 text-slate-800 dark:text-white hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
        >
          Contact Me
        </a>
      </div>
    </div>
  );
}
