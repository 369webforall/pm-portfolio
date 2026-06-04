// components/About.tsx

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10">About Me</h2>

        <p className="text-lg text-gray-600 leading-relaxed">
          I am a passionate Full Stack Web Developer with over 5 years of
          experience creating modern, responsive, and scalable web applications.
          My expertise includes HTML, CSS, JavaScript, MERN Stack, Next.js,
          TailwindCSS, ShadCN UI, Zod, Prisma, database design, deployment,
          hosting, and cloud infrastructure.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 bg-white rounded-xl shadow">
            <h3 className="font-bold text-xl">Frontend</h3>
            <p className="mt-3">
              HTML, CSS, JavaScript, React, Next.js, TailwindCSS, ShadCN
            </p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow">
            <h3 className="font-bold text-xl">Backend</h3>
            <p className="mt-3">
              Node.js, Express.js, Prisma, REST APIs, Authentication
            </p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow">
            <h3 className="font-bold text-xl">DevOps</h3>
            <p className="mt-3">
              Hosting, Deployment, CI/CD, Linux Servers, Cloud Platforms
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
