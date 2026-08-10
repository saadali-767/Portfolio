import Link from "next/link";
import { FaLinkedinIn, FaInstagram, FaGithub, FaWhatsapp } from "react-icons/fa";

const socials = [
  { name: "LinkedIn", Icon: FaLinkedinIn, href: "https://www.linkedin.com/in/saadali1dev/" },
  { name: "Instagram", Icon: FaInstagram, href: "https://www.instagram.com/saadalidev_/?hl=en" },
  { name: "GitHub", Icon: FaGithub, href: "https://github.com/saadali-767" },
  { name: "WhatsApp", Icon: FaWhatsapp, href: "https://wa.me/923481507499" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 dark:border-white/10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-transparent">
              Saad Ali
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Full Stack Developer &amp; AI Engineer
            </p>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/#home" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition">Home</Link>
            <Link href="/#about" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition">About</Link>
            <Link href="/projects" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition">Projects</Link>
            <Link href="/#contact" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition">Contact</Link>
          </nav>

          {/* Socials */}
          <div className="flex gap-4 text-slate-600 dark:text-slate-300">
            {socials.map(({ name, Icon, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 hover:-translate-y-0.5 transition"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-6">
          © {new Date().getFullYear()} Saad Ali. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
