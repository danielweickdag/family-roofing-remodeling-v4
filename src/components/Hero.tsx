import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-[600px] text-white overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center animate-ken-burns" 
        style={{ backgroundImage: "url('https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')" }}
      ></div>
      <div className="relative container mx-auto h-full flex flex-col justify-center items-center text-center bg-black bg-opacity-60 p-8">
        <h2 className="text-sm font-bold uppercase text-green-300">Trusted Exterior Experts</h2>
        <h1 className="text-4xl md:text-6xl font-bold mb-2">Family Roofing and Remodeling</h1>
        <p className="text-lg text-gray-300 mb-4">Licensed & Bonded | Residential & Commercial</p>
        <p className="text-lg md:text-xl mb-8 max-w-2xl">Protecting homes and businesses with quality craftsmanship, dependable service, and durable exterior solutions.</p>
        <div className="flex space-x-4">
          <a href="#contact" className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 text-lg font-semibold">Request Free Estimate</a>
          <a href="#services" className="bg-gray-700 text-white px-6 py-3 rounded-md hover:bg-gray-800 text-lg font-semibold">Explore Services</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
