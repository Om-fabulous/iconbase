export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-gray-800">
        <h1 className="text-3xl font-bold text-cyan-400">
          IconsBase AI
        </h1>

        <button className="bg-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-600 transition">
          Apply Now
        </button>
      </nav>

      {/* Hero Section */}
      <section className="px-8 py-24 text-center">
        <h1 className="text-6xl font-bold leading-tight mb-6">
          Become an <br />
          <span className="text-cyan-400">
            AI Marketing Expert
          </span>
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-10">
          Learn AI tools, digital marketing, live projects,
          and placement-focused skills.
        </p>

        <div className="flex justify-center gap-5">
          <button className="bg-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-600 transition">
            Start Learning
          </button>

          <button className="border border-gray-700 px-8 py-4 rounded-xl hover:bg-gray-900 transition">
            Explore Courses
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="px-8 py-20 bg-gray-950">
        <h2 className="text-4xl font-bold text-center mb-14">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          <div className="bg-black border border-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
              AI Tools
            </h3>

            <p className="text-gray-400">
              Learn ChatGPT, Canva AI, automation tools,
              and AI content creation.
            </p>
          </div>

          <div className="bg-black border border-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
              Live Projects
            </h3>

            <p className="text-gray-400">
              Work on real campaigns and build an
              industry-ready portfolio.
            </p>
          </div>

          <div className="bg-black border border-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
              Placements
            </h3>

            <p className="text-gray-400">
              Get career guidance, internships,
              and placement support.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 border-t border-gray-800">
        <p className="text-gray-500">
          © 2026 IconsBase AI. All rights reserved.
        </p>
      </footer>

    </main>
  );
}