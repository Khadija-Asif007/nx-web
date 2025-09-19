import Image from "next/image";

export default function About() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center mt-10">
      {/* Left Image */}
      <div>
        <Image
          src="/about.jpg"
          alt="About Our Work"
          width={600}
          height={400}
          className="rounded-2xl shadow-lg"
        />
      </div>

      {/* Right Text */}
      <div>
        <h2 className="text-4xl font-bold text-blue-600 mb-4">About Us</h2>
        <p className="text-lg leading-relaxed text-gray-700">
          We are a team of creative developers who aim to build web solutions 
          that are not only functional but also visually captivating. Our 
          philosophy revolves around clean design, efficient performance, 
          and meaningful digital experiences for every user.
        </p>
      </div>
    </section>
  );
}
