export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-900 dark:to-purple-900 text-white py-24 px-6 text-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">
        PixelCraft Studio
      </h1>
      <p className="text-lg md:text-xl mb-8 text-indigo-100">
        We design and build digital experiences that grow your business
      </p>
      <button className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-full hover:bg-indigo-100 transition">
        Get Started
      </button>
    </section>
  );
}
