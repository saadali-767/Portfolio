import Link from 'next/link';
import ThemeToggle from '@/app/components/ThemeToggle';

export default function Header () {
  const linkClass = "text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-indigo-600 dark:after:bg-indigo-400 after:transition-all after:duration-300 hover:after:w-full";

  return (
    <header className="sticky top-0 z-50 h-20 backdrop-blur-md bg-white/70 dark:bg-[#0b1020]/70 border-b border-slate-200/70 dark:border-white/10">
      <div className="container mx-auto px-4 h-full">
        <nav className="flex items-center justify-between relative h-full">
          <div className="flex items-center gap-4 md:gap-12">
            <Link className={linkClass} href="/#home"> Home </Link>
            <Link className={linkClass} href="/#about"> About </Link>
            <Link className={linkClass} href="/projects"> Projects </Link>
            <Link className={linkClass} href="/#contact"> Contact </Link>
          </div>

          <Link href="/#home" className="md:absolute md:left-1/2 md:transform md:-translate-x-1/2 text-2xl font-bold text-white w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-fuchsia-600 shadow-lg shadow-indigo-500/30 hover:scale-105 transition-transform duration-300">
            SA
          </Link>

          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}