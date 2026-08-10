import { Mail, ArrowUpRight } from "lucide-react";
import { FaLinkedinIn, FaInstagram, FaWhatsapp, FaGithub } from "react-icons/fa";
import Reveal from "../Reveal";

const EMAIL = "saad.ali203228@gmail.com";

const contactMethods = [
  {
    name: "Email",
    Icon: Mail,
    label: EMAIL,
    href: `mailto:${EMAIL}`,
    gradient: "from-rose-500 to-orange-500",
    glow: "rgba(244,63,94,0.45)",
  },
  {
    name: "LinkedIn",
    Icon: FaLinkedinIn,
    label: "in/saadali1dev",
    href: "https://www.linkedin.com/in/saadali1dev/",
    gradient: "from-sky-600 to-blue-600",
    glow: "rgba(2,132,199,0.45)",
  },
  {
    name: "Instagram",
    Icon: FaInstagram,
    label: "@saadalidev_",
    href: "https://www.instagram.com/saadalidev_/?hl=en",
    gradient: "from-fuchsia-600 to-pink-500",
    glow: "rgba(217,70,239,0.45)",
  },
  {
    name: "GitHub",
    Icon: FaGithub,
    label: "saadali-767",
    href: "https://github.com/saadali-767",
    gradient: "from-slate-700 to-slate-900",
    glow: "rgba(100,116,139,0.5)",
  },
  {
    name: "WhatsApp",
    Icon: FaWhatsapp,
    label: "+92 348 1507499",
    href: "https://wa.me/923481507499",
    gradient: "from-emerald-500 to-green-600",
    glow: "rgba(16,185,129,0.45)",
  },
];

export default function ContactSection() {
  return (
    <div className="flex-1 flex items-center justify-center py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-4">
            Get in touch
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.2] pb-3 mb-6 bg-gradient-to-r from-slate-900 via-indigo-800 to-fuchsia-700 dark:from-white dark:via-indigo-200 dark:to-fuchsia-300 bg-clip-text text-transparent">
            Let&apos;s Build Something Great
          </h2>

          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 text-lg mb-10">
            Have a project in mind or just want to say hi? Pick whichever channel
            you prefer — I read everything.
          </p>
        </div>

        {/* Contact widgets */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
          {contactMethods.map((method, i) => {
            const Icon = method.Icon;
            return (
              <Reveal key={method.name} delay={i * 80}>
                <a
                  href={method.href}
                  target={method.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group relative block h-full"
                >
                  {/* Hover glow */}
                  <div
                    className="absolute -inset-0.5 rounded-2xl opacity-0 blur transition duration-500 group-hover:opacity-70"
                    style={{ background: method.glow }}
                  />

                  <div className="relative flex h-full flex-col items-center gap-3 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm p-5 transition-transform duration-300 group-hover:-translate-y-1.5">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${method.gradient} text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}
                    >
                      <Icon size={20} />
                    </div>

                    <div className="w-full text-center">
                      <h3 className="flex items-center justify-center gap-1 text-sm font-semibold text-slate-900 dark:text-white">
                        {method.name}
                        <ArrowUpRight
                          size={14}
                          className="text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-500"
                        />
                      </h3>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {method.label}
                      </p>
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
