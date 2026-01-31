"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";

export default function DeveloperImage() {
  const [counts, setCounts] = useState({ clients: 0, projects: 0, years: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCount('clients', 20, 2000);
          animateCount('projects', 20, 2000);
          animateCount('years', 4, 2000);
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
        setCounts(prev => ({ ...prev, [key]: target }));
        clearInterval(timer);
      } else {
        setCounts(prev => ({ ...prev, [key]: Math.floor(current) }));
      }
    }, stepDuration);
  };

  return (
    <div className="container mx-auto px-10 py-10 mb-32">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
        
        {/* CENTER: Image - appears first on mobile */}
        <div className="lg:w-1/3 flex justify-center lg:order-2">
          <Image 
            src="/images/developer5.jpg" 
            alt="Developer" 
            width={500} 
            height={500}
            className="rounded-lg"
          />
        </div>

        {/* LEFT: Biography - appears second on mobile */}
        <div className="lg:w-1/3 text-center lg:text-left lg:order-1">
          <h2 className="text-3xl font-semibold mb-4 tracking-wide">
            BIOGRAPHY
          </h2>

          <p className="text-gray-700 leading-relaxed text-justify mb-4">
            Hi, I am <span className="font-bold text-gray-900">Saad Ali</span>, a web developer and AI engineer with a strong passion for building modern, scalable, and user-centric software solutions. My foundation spans core computer science principles alongside hands-on experience in designing and developing high-quality web applications that emphasize performance, usability, and clean architecture.
          </p>

          <p className="text-gray-700 leading-relaxed text-justify mb-4">
            My primary interests lie in Machine Learning and intelligent systems, particularly in the practical application of Retrieval-Augmented Generation (RAG)–based Large Language Models. I enjoy working with data-driven models, integrating LLMs into real-world applications, and creating systems that transform complex information into meaningful, actionable insights.
          </p>

          <p className="text-gray-700 leading-relaxed text-justify">
            Alongside AI and ML, I have a solid background in full-stack web development, enabling me to bridge the gap between advanced algorithms and intuitive user experiences. As a Class of 2024 Computer Science graduate, I continuously seek opportunities to learn, innovate, and contribute to impactful projects at the intersection of Machine Learning, Web Development, and Generative AI.
          </p>
        </div>

        {/* RIGHT: Stats — hidden below 1024px */}
        <div ref={statsRef} className="lg:w-1/4 -ml-10 hidden lg:flex flex-col gap-16 text-right lg:order-3">
          <div>
            <h3 className="text-7xl font-bold font-sans tracking-tight leading-none">
              {counts.clients}+
            </h3>
            <p className="text-lg text-gray-600 mt-2">
              Satisfied Clients
            </p>
          </div>
          <div>
            <h3 className="text-7xl font-bold font-sans tracking-tight leading-none">
              {counts.projects}+
            </h3>
            <p className="text-lg text-gray-600 mt-2">
              Projects Completed
            </p>
          </div>
          <div>
            <h3 className="text-7xl font-bold font-sans tracking-tight leading-none">
              {counts.years}+
            </h3>
            <p className="text-lg text-gray-600 mt-2">
              Years of Experience
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}