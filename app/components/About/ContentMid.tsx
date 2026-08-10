"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { Bot } from "lucide-react";
import { SiJavascript, SiPython, SiNextdotjs, SiReact, SiDjango } from "react-icons/si";

export default function DeveloperImage() {
  const [counts, setCounts] = useState({ clients: 0, projects: 0, years: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);
  const [rotation, setRotation] = useState(0);
  const statsRef = useRef(null);

  // Cycle the logos through the slots so they swap places.
  useEffect(() => {
    const id = setInterval(() => setRotation((r) => r + 1), 2800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCount("clients", 20, 2000);
          animateCount("projects", 20, 2000);
          animateCount("years", 4, 2000);
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCount = (key: keyof typeof counts, target: number, duration: number) => {
    const steps = 60;
    const increment = target / steps;
    const stepDuration = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCounts((prev) => ({ ...prev, [key]: target }));
        clearInterval(timer);
      } else {
        setCounts((prev) => ({ ...prev, [key]: Math.floor(current) }));
      }
    }, stepDuration);
  };

  const stats = [
    { value: counts.clients, label: "Satisfied Clients" },
    { value: counts.projects, label: "Projects Completed" },
    { value: counts.years, label: "Years of Experience" },
  ];

  // All tech logos, cycled through the slots so they "switch places".
  const allTechs = [
    { name: "JavaScript", Icon: SiJavascript, iconColor: "text-yellow-500", glow: "rgba(234,179,8,0.55)" },
    { name: "React", Icon: SiReact, iconColor: "text-cyan-400", glow: "rgba(34,211,238,0.55)" },
    { name: "Python", Icon: SiPython, iconColor: "text-sky-500", glow: "rgba(14,165,233,0.55)" },
    { name: "Django", Icon: SiDjango, iconColor: "text-emerald-700 dark:text-emerald-500", glow: "rgba(16,185,129,0.55)" },
    { name: "Next.js", Icon: SiNextdotjs, iconColor: "text-slate-900 dark:text-white", glow: "rgba(148,163,184,0.6)" },
    { name: "Chatbots", Icon: Bot, iconColor: "text-fuchsia-500", glow: "rgba(217,70,239,0.55)" },
  ];

  // Rotate the order on an interval to swap the logos around.
  const rotated = allTechs.map((_, i) => allTechs[(i + rotation) % allTechs.length]);
  const logoColumns = [
    [rotated[0], rotated[1], rotated[2]],
    [rotated[3], rotated[4], rotated[5]],
  ];

  const renderLogo = (tech: (typeof allTechs)[number], i: number) => {
    const Icon = tech.Icon;
    return (
      <div key={`${tech.name}-${rotation}`} className="animate-flip-in">
        <div
          className="flex flex-col items-center gap-2 animate-float"
          style={{ animationDelay: `${i * 0.5}s` }}
        >
          <div
            className="flex items-center justify-center w-16 h-16 xl:w-20 xl:h-20 rounded-2xl bg-white/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 animate-glow"
            style={{ ["--glow" as string]: tech.glow, animationDelay: `${i * 0.4}s` }}
          >
            <Icon className={`${tech.iconColor} w-9 h-9 xl:w-11 xl:h-11`} />
          </div>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {tech.name}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-6 xl:gap-12 items-stretch">

        {/* LEFT: Biography */}
        <div className="flex flex-col justify-between text-center lg:text-left order-2 lg:order-1">
          <h3 className="text-2xl font-bold tracking-wide text-slate-900 dark:text-white">
            BIOGRAPHY
          </h3>

          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
            Hi, I am <span className="font-bold text-indigo-600 dark:text-indigo-400">Saad Ali</span>, a
            web developer and AI engineer with a curious, build-first mindset. Beyond
            code, I love to travel and explore new places, and I am an avid e-gamer —
            experiences that keep me creative, competitive, and always eager to learn
            something new.
          </p>

          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
            On the technical side, I work across the full stack — building responsive
            interfaces with React, Next.js, and TypeScript, and backend services with
            Node.js and databases. I also specialize in Machine Learning and RAG-based
            Large Language Models, integrating AI into real-world applications that turn
            complex data into meaningful insights.
          </p>
        </div>

        {/* MIDDLE: Image (the original about image) */}
        <div className="flex items-center justify-center order-1 lg:order-2">
          <div className="relative rounded-2xl overflow-hidden ring-4 ring-indigo-500/30 shadow-2xl shadow-indigo-500/20">
            <Image
              src="/port-hero.jpeg"
              alt="Saad Ali"
              width={420}
              height={420}
              className="h-[clamp(240px,min(40vh,30vw),420px)] w-[clamp(240px,min(40vh,30vw),420px)] object-cover"
            />
          </div>
        </div>

        {/* RIGHT: Stats — aligned top & bottom with the biography */}
        <div
          ref={statsRef}
          className="grid grid-cols-3 gap-2 xl:gap-4 h-full order-3"
        >
          {/* Column 1: numbers */}
          <div className="flex flex-col justify-between items-center text-center gap-10 sm:gap-0">
            {stats.map((stat) => (
              <div key={stat.label}>
                <h3 className="text-3xl xl:text-5xl font-bold font-sans tracking-tight leading-none bg-gradient-to-br from-indigo-600 to-fuchsia-600 dark:from-indigo-400 dark:to-fuchsia-400 bg-clip-text text-transparent">
                  {stat.value}+
                </h3>
                <p className="text-xs xl:text-sm text-slate-500 dark:text-slate-400 mt-1.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Column 2: rotating logos */}
          <div className="flex flex-col justify-between items-center gap-10 sm:gap-0">
            {logoColumns[0].map((tech, i) => renderLogo(tech, i))}
          </div>

          {/* Column 3: rotating logos */}
          <div className="flex flex-col justify-between items-center gap-10 sm:gap-0">
            {logoColumns[1].map((tech, i) => renderLogo(tech, i))}
          </div>
        </div>

      </div>
    </div>
  );
}
