import Image from "next/image";

export default function Portfolio() {
  const projects = [
    { title: "E-Commerce Website", image: "/p1.jpg" },
    { title: "Finance Dashboard", image: "/p2.png" },
    { title: "Fashion Store Redesign", image: "/p3.jpg" },
    { title: "Real Estate Platform", image: "/p4.jpg" },
    { title: "Restaurant Branding", image: "/p5.jpg" },
    { title: "Fitness App UI", image: "/p6.png" },
  ];

  return (
    <section className="py-20 px-6 bg-white dark:bg-black">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
        Our Work
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="rounded-2xl overflow-hidden shadow-md hover:scale-105 transition transform cursor-pointer"
          >
            <div className="relative h-48 w-full">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                {project.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
