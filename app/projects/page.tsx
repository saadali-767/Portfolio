import ProjectsHero from "../components/Projects/ProjectsHero";
import FeaturedGrid from "../components/Projects/FeaturedGrid";
import ProjectScroller from "../components/Projects/ProjectScroller";
import Footer from "../footer";

export default function Page() {
  return (
    <>
      <main className="pb-8">
        <ProjectsHero />
        <FeaturedGrid />
        <ProjectScroller />
      </main>
      <Footer />
    </>
  );
}
