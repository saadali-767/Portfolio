import ContentUp from "../About/ContentUp";
import ContentMid from "../About/ContentMid";

export default function AboutSection() {
  return (
    <section id="about" className="snap-section flex flex-col justify-center py-10">
      <ContentUp />
      <ContentMid />
    </section>
  );
}
