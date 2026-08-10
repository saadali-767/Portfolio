import ContentUp from "../components/About/ContentUp";
import ContentMid from "../components/About/ContentMid";
import Footer from "../footer";

export default function Page() {
  return (
    <>
      <div className="py-12">
        <ContentUp />
        <ContentMid />
      </div>
      <Footer />
    </>
  );
}
