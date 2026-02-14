"use client";

export default function Technologies() {
  const techs = [
    { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" },
    { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Python (AI)", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-gray-900">Technologies We Use</h2>
        <p className="mt-4 text-lg text-gray-500">
          We use the latest and most reliable tech stack to build your products.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
        {techs.map((tech, index) => (
          <div key={index} className="flex flex-col items-center p-4 hover:scale-110 transition-transform duration-300">
            <img src={tech.logo} alt={tech.name} className="h-16 w-16 mb-4" />
            <span className="font-semibold text-gray-700">{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}