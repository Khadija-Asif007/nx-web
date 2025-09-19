import Image from "next/image";

export default function Contact() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center mt-10">
      {/* Left Image */}
      <div>
        <Image
          src="/contact.jpg"
          alt="Get in Touch"
          width={600}
          height={400}
          className="rounded-2xl shadow-lg"
        />
      </div>

      {/* Right Text */}
      <div>
        <h2 className="text-4xl font-bold text-blue-600 mb-4">Contact Us</h2>
        <p className="text-lg leading-relaxed text-gray-700">
          Have an idea, a question, or just want to connect? We’re here to listen. 
          Reach out through this page, and let’s start a conversation that could 
          lead to something truly impactful.
        </p>
      </div>
    </section>
  );
}
