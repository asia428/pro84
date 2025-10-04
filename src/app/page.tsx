export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-white text-gray-800 px-6">
      
      {/* Header */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-blue-700 mb-6">
        BizConnect 💼
      </h1>

      {/* Subheading */}
      <p className="text-lg md:text-xl text-gray-600 max-w-2xl text-center mb-10">
        A modern platform to connect businesses and clients.  
        Built with <span className="font-semibold text-blue-600">Next.js 15</span> & <span className="font-semibold text-blue-600">Tailwind CSS</span>.
      </p>

      {/* Call to Action */}
      <div className="space-x-4">
        <button className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 transition">
          Get Started
        </button>
        <button className="px-6 py-3 border border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition">
          Learn More
        </button>
      </div>

      {/* Image/Illustration */}
      <div className="mt-12">
        <img 
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216" 
          alt="Business Meeting" 
          className="w-96 h-64 rounded-xl shadow-lg object-cover"
        />
      </div>
    </section>
  );
}
