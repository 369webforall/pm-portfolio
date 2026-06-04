// components/Experience.tsx

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12">Experience</h2>

        <div className="space-y-8">
          <div className="border-l-4 border-blue-600 pl-6">
            <h3 className="text-2xl font-semibold">
              Senior Full Stack Developer
            </h3>

            <p className="text-gray-500">2021 - Present</p>

            <p className="mt-3 text-gray-600">
              Building enterprise-grade web applications using Next.js,
              TypeScript, MERN Stack, Prisma, PostgreSQL, and modern cloud
              infrastructure.
            </p>
          </div>

          <div className="border-l-4 border-blue-600 pl-6">
            <h3 className="text-2xl font-semibold">Full Stack Developer</h3>

            <p className="text-gray-500">2019 - 2021</p>

            <p className="mt-3 text-gray-600">
              Developed responsive websites, REST APIs, e-commerce platforms,
              and dashboard applications for clients across multiple industries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
