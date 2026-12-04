import React, { useState, useEffect } from 'react';

const Home = () => {
  const slides = [
    {
      url: 'https://unsplash.com',
      title: 'Empower Your Workforce',
      subtitle: 'Streamline HR operations, employee records, and payroll in one place.'
    },
    {
      url: 'https://unsplash.com',
      title: 'Smart Team Management',
      subtitle: 'Keep track of employee details, contact information, and roles effortlessly.'
    },
    {
      url: 'https://unsplash.com',
      title: 'Accurate & Secure Data',
      subtitle: 'Built for modern organizations to manage people with speed and clarity.'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    setCurrentIndex(isFirstSlide ? slides.length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === slides.length - 1;
    setCurrentIndex(isLastSlide ? 0 : currentIndex + 1);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      {/* Navbar */}
      {/* <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-md sticky top-0 z-50">
        <div className="text-2xl font-bold tracking-wide">
          EMS <span className="text-blue-400">Portal</span>
        </div>
        <div className="flex gap-6 items-center text-sm font-medium">
          <a href="#home" className="hover:text-blue-400 transition">Home</a>
          <a href="#services" className="hover:text-blue-400 transition">Services</a>
          <a href="#about" className="hover:text-blue-400 transition">About</a>
          <a href="#contact" className="hover:text-blue-400 transition">Reach Out</a>
        </div>
      </nav> */}

      {/* Image Slider */}
      <section id="home" className="relative w-full h-[450px] overflow-hidden bg-gray-900">
        <img
          src={slides[currentIndex].url}
          alt={slides[currentIndex].title}
          className="w-full h-full object-cover opacity-50 transition-all duration-500"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {slides[currentIndex].title}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
            {slides[currentIndex].subtitle}
          </p>
        </div>

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full cursor-pointer transition"
        >
          &#10094;
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full cursor-pointer transition"
        >
          &#10095;
        </button>

        {/* Slide Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full cursor-pointer transition ${
                currentIndex === index ? 'bg-blue-500 scale-110' : 'bg-white/60'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="max-w-6xl mx-auto px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Our Services</h2>
          <p className="text-gray-500 mt-2">Everything you need to manage your organization smoothly.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          <div className="w-full sm:w-80 bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-xl font-bold mb-4">
              01
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Employee Directory</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Store, view, and organize all employee profiles, contact information, and personal records in a centralized hub.
            </p>
          </div>

          <div className="w-full sm:w-80 bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center text-xl font-bold mb-4">
              02
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Payroll & Salary Tracking</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Maintain accurate compensation records and monitor salary structures across your entire workforce without hassle.
            </p>
          </div>

          <div className="w-full sm:w-80 bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center text-xl font-bold mb-4">
              03
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Quick Record Updates</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Easily onboard new hires, update existing employee information, or remove outdated profiles in seconds.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white border-y border-gray-200 py-16 px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <img
              src="https://img.magnific.com/free-vector/hiring-agency-candidates-job-interview_1262-18940.jpg?semt=ais_hybrid&w=740&q=80"
              alt="About EMS"
              className="rounded-xl shadow-md w-full h-80 object-cover"
            />
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">About Our System</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our Employee Management System is designed to eliminate messy spreadsheets and paperwork. Whether you are a growing startup or an established enterprise, our platform helps HR teams stay organized and focused on people.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With a clean interface and fast performance, managing employee records, salaries, and contact details becomes effortless for your entire administrative team.
            </p>
          </div>
        </div>
      </section>

      {/* Reach Out / Contact Section */}
      <section id="contact" className="max-w-4xl mx-auto w-full px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Reach Out to Us</h2>
          <p className="text-gray-500 mt-2">Have questions or need support? Send us a message.</p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200 flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-1/3 flex flex-col justify-between bg-gray-900 text-white p-6 rounded-lg">
            <div>
              <h3 className="text-lg font-bold mb-4">Contact Info</h3>
              <p className="text-sm text-gray-300 mb-3">support@emsportal.com</p>
              <p className="text-sm text-gray-300 mb-3">+91 98765 43210</p>
              <p className="text-sm text-gray-300">Tech Park, Jaipur, Rajasthan</p>
            </div>
            <p className="text-xs text-gray-400 mt-8">Mon – Fri, 9:00 AM – 6:00 PM</p>
          </div>

          <form className="w-full md:w-2/3 flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition cursor-pointer self-start"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm mt-auto">
        &copy; {new Date().getFullYear()} EMS Portal. All rights reserved.
      </footer> */}
    </div>
  );
};

export default Home;
