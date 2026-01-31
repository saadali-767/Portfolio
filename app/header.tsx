import Link from 'next/link';

export default function Header () {
  return (
    <header className="bg-white py-8 mt-4">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between md:justify-start md:gap-20 relative">
          <div className="flex items-center gap-4 md:gap-20">
            <Link className="text-black hover:text-gray-700 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-black after:transition-all after:duration-300 hover:after:w-full pb-1" href = "/"> Home </Link>
            <Link className="text-black hover:text-gray-700 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-black after:transition-all after:duration-300 hover:after:w-full pb-1" href = "/about"> About </Link>
            <Link className="text-black hover:text-gray-700 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-black after:transition-all after:duration-300 hover:after:w-full pb-1" href = "/projects"> Projects </Link>
            <Link className="text-black hover:text-gray-700 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-black after:transition-all after:duration-300 hover:after:w-full pb-1" href = "/contact"> Contact </Link>
          </div>
          
          <Link href="/" className="md:absolute md:left-1/2 md:transform md:-translate-x-1/2 text-3xl font-bold text-white bg-black rounded-full w-16 h-16 flex items-center justify-center hover:animate-pulse hover:bg-gradient-to-r hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 transition-all duration-300">
            SA
          </Link>
        </nav>
      </div>
    </header>
  );
}