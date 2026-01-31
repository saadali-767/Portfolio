import DeveloperImage from "./DeveloperImage";
import ContentRight from "./ContentRight";
export default function Content() {
  return (
    <div className="container mx-auto px-4 py-12 mb-10">
      <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
        <DeveloperImage />
        <ContentRight />
      </div>
    </div>
  );
}