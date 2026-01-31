import { ExternalLink } from "lucide-react";

export default function ContentRight() {
  return (
    <div className="flex flex-col">
      <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-black leading-tight font-serif">
        Turning Your Creative Vision Into A Successful Reality
      </h1>

      <p className="text-base md:text-lg text-gray-700 mt-4 leading-relaxed">
        As a full stack developer, I am dedicated to turning ideas into innovative web applications. Explore my latest projects and ideas, showcasing my expertise in Web Development and Artificial Intelligence
      </p>

      {/* Buttons row */}
      <div className="flex items-center gap-6 mt-6">
        {/* Resume button */}
        <a 
          href="/resume.pdf" 
          download="SaadAli_Resume.pdf"
          className="inline-flex w-fit items-center gap-2 px-4 py-2 bg-black text-white rounded-md font-medium hover:bg-gray-500 transition"
        >
          Resume
          <ExternalLink size={18} />
        </a>

        {/* Contact button with animated underline */}
        <a
          href="/contact"
          className="
            relative font-medium text-black
            after:absolute after:left-0 after:-bottom-1
            after:h-[2px] after:w-0 after:bg-black
            after:transition-all after:duration-300
            hover:after:w-full
          "
        >
          Contact
        </a>
      </div>
    </div>
  );
}