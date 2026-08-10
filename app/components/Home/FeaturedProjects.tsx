import Image from "next/image";

const defaultSize = "h-24 w-24 sm:h-28 sm:w-28";
const logoSize = "h-40 w-40 sm:h-44 sm:w-44";

const projectIcons = [
  {
    id: 1,
    src: "/logos/qcs86-bg.png",
    srcDark: "/logos/qcs86-bgwhite.png",
    label: "QCS86",
    href: "https://www.qcs86.com/",
    size: logoSize,
  },
  {
    id: 2,
    src: "/logos/transbook-light.png",
    srcDark: "/logos/transbook-dark.png",
    label: "TransBook",
    href: "https://transbook-user.vercel.app",
    size: logoSize,
  },
  {
    id: 3,
    src: "/logos/teacher-light.png",
    srcDark: "/logos/teacher-dark.png",
    label: "Teacher's Pet",
    // href: added once the live link is ready
    size: logoSize,
  },
  {
    id: 4,
    src: "/logos/jawab-bg.png",
    label: "Jawab",
    href: "https://jawab.io/en",
    size: logoSize,
  },
];

export default function FeaturedProjects() {
  // Duplicate the list so the marquee can loop seamlessly.
  const loopIcons = [...projectIcons, ...projectIcons];

  return (
    <section className="w-full mt-10 sm:mt-14">
      <h2 className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400 mb-4">
        Featured Projects
      </h2>

      {/* Slim full-bleed scroller — fixed height keeps logos aligned regardless of size */}
      <div className="marquee-track relative w-full overflow-hidden h-44 sm:h-48 flex items-center">
        {/* Soft fade on the edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-[#f5f3ff] dark:from-[#0b1020] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-[#f5f3ff] dark:from-[#0b1020] to-transparent" />

        <div className="animate-marquee flex w-max items-center">
          {loopIcons.map((icon, index) => {
            const imgClass = `${icon.size ?? defaultSize} object-contain transition-transform duration-300 hover:scale-110`;

            const logo = icon.srcDark ? (
              // Theme-specific logo: light image in light mode, dark image in dark mode
              <>
                <Image
                  src={icon.src}
                  alt={icon.label}
                  width={160}
                  height={160}
                  unoptimized
                  className={`${imgClass} block dark:hidden`}
                />
                <Image
                  src={icon.srcDark}
                  alt={icon.label}
                  width={160}
                  height={160}
                  unoptimized
                  className={`${imgClass} hidden dark:block`}
                />
              </>
            ) : (
              <Image
                src={icon.src}
                alt={icon.label}
                width={160}
                height={160}
                unoptimized
                className={imgClass}
              />
            );

            // mr on every item (incl. the last) keeps the -50% loop seamless
            return icon.href ? (
              <a
                key={`${icon.id}-${index}`}
                href={icon.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={icon.label}
                className="flex-shrink-0 mr-[18vw]"
              >
                {logo}
              </a>
            ) : (
              <div key={`${icon.id}-${index}`} className="flex-shrink-0 mr-[18vw]">
                {logo}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
