export default function Services() {
  const services = [
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "We craft intuitive interfaces that users love to interact with.",
    },
    {
      icon: "💻",
      title: "Web Development",
      description: "We build fast, scalable websites using modern technologies.",
    },
    {
      icon: "🏷️",
      title: "Branding",
      description: "We create memorable brand identities that stand out.",
    },
    {
      icon: "📈",
      title: "Digital Marketing",
      description: "We help you reach the right audience and grow online.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
        Our Services
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
              {service.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
