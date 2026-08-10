import Hero from "./Hero";
import FeaturedProjects from "./FeaturedProjects";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import Footer from "@/app/footer";

export default function Home() {
  return (
    <main className="flex flex-col">
      {/* SECTION 1: hero + sleek looper */}
      <section id="home" className="snap-section flex flex-col justify-between pt-6 pb-4">
        <Hero />
        <FeaturedProjects />
      </section>

      {/* SECTION 2: about me */}
      <AboutSection />

      {/* SECTION 3: contact hero + footer */}
      <section id="contact" className="snap-section flex flex-col">
        <ContactSection />
        <Footer />
      </section>
    </main>
  );
}
