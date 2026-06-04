// components/Hero.tsx

import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-blue-600 font-semibold">
            Full Stack Web Developer
          </p>

          <h1 className="text-5xl font-bold mt-4">
            Hi, I'm Phomelelo Mkhatshwa
          </h1>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Experienced Full Stack Developer with 5 years of professional
            experience building scalable web applications using modern
            technologies including Next.js, MERN Stack, Prisma, TailwindCSS,
            ShadCN UI, and cloud hosting solutions.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="mailto:dphomelelo5@gmail.com"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Contact Me
            </a>

            <a href="#experience" className="border px-6 py-3 rounded-lg">
              View Experience
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <Image
            src="/hero_image.jpg"
            alt="Phomelelo Mkhatshwa"
            width={400}
            height={400}
            className="rounded-3xl shadow-xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}
