export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      {/* Navbar */}
      <nav className="bg-white shadow-md fixed w-full top-0 left-0">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-xl font-bold">My Website</h1>
          <ul className="flex space-x-6">
            <li>
              <a href="#home" className="hover:text-blue-500">Home</a>
            </li>
            <li>
              <a href="#about" className="hover:text-blue-500">About</a>
            </li>
            <li>
              <a href="#contact" className="hover:text-blue-500">Contact</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Home Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center bg-blue-100 pt-20"
      >
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4">Welcome to Foodie's Haven</h2>
          <p className="text-lg text-green-700">
             Experience the taste of authentic cuisine with fresh ingredients and a cozy atmosphere.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center bg-green-100"
      >
        <div className="max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">About Our Restaurant</h2>
          <p className="text-lg text-green-700">
             At Foodie's Haven, we serve a variety of traditional and modern dishes prepared with love.
        Our chefs use locally sourced ingredients to ensure the highest quality meals.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center bg-yellow-100"
      >
        <div className="max-w-2xl text-center">
          <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
          <p className="mb-2 text-lg">📍 Location: Main Street, City Center</p>
          <p className="mb-2 text-lg">📞 Phone: +92 300 1234567</p>
          
          <p className="text-lg text-gray-700 mb-4">
            Get in touch with us through this section.
          </p>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-2 border rounded-md"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-2 border rounded-md"
            />
            <textarea
              placeholder="Your Message"
              className="w-full p-2 border rounded-md"
            />
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
            >
              Send
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
