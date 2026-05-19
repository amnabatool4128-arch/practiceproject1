export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center px-4">
      <div className="text-center text-white max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Explore the World with Us 🌍✈️
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-8">
          Your ultimate travel guide to discover amazing destinations, hidden
          gems, and unforgettable experiences.
        </p>

        <div className="flex justify-center gap-4">
          <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
            Get Started
          </button>

          <button className="border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}
