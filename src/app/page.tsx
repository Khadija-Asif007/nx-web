import Image from "next/image";

export default function Home() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center mt-10">
      {/* Left Image */}
      <div>
        <Image
          src="/home.jpg"
          alt="Modern Home Design"
          width={600}
          height={400}
          className="rounded-2xl shadow-lg"
        />
      </div>

      {/* Right Text */}
      <div>
        <h2 className="text-4xl font-bold text-blue-600 mb-4">Welcome to UniqueSite</h2>
        <p className="text-lg leading-relaxed text-gray-700">
          At UniqueSite, we believe every digital journey should feel effortless and inspiring. 
          This platform is built with simplicity and modern design at its heart, ensuring users 
          enjoy a smooth and engaging experience while exploring content.
        </p>
      </div>
    </section>
  );
}
