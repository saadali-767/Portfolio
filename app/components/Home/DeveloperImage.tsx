import Image from "next/image";

export default function DeveloperImage() {
  return (
    <div className="container mx-auto px-10 py-10">
      <Image 
        src="/images/developer3.jpg" 
        alt="Developer" 
        width={600} 
        height={500}
      />
    </div>
  );
}
