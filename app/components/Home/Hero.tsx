import Image from "next/image";
import ContentRight from "./ContentRight";

export default function Hero() {
  return (
    <section className="w-full flex-1 flex items-center">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-14">
          {/* HERO IMAGE — swap /images/developer3.jpg for your own image */}
          <div className="flex-shrink-0">
            <div className="relative rounded-full overflow-hidden ring-4 ring-indigo-500/30 shadow-2xl shadow-indigo-500/20">
              <Image
                src="/images/developer3.jpg"
                alt="Developer"
                width={420}
                height={420}
                priority
                className="h-[clamp(220px,38vh,400px)] w-[clamp(220px,38vh,400px)] object-cover"
              />
            </div>
          </div>

          <ContentRight />
        </div>
      </div>
    </section>
  );
}
