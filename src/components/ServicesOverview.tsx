import React from 'react';

const services = [
  {
    title: 'Flat Roofs',
    description: 'Durable flat roofing systems designed for weather resistance and longevity.'
  },
  {
    title: 'Shingle Roofs',
    description: 'Professional shingle installation and replacement for lasting curb appeal.'
  },
  {
    title: 'Siding',
    description: 'High-quality siding options to protect your property and boost efficiency.'
  },
  {
    title: 'Tuckpointing',
    description: 'Precision masonry restoration to reinforce structural integrity and aesthetics.'
  },
  {
    title: 'Concrete',
    description: 'Reliable concrete solutions for driveways, patios, and foundations.'
  }
];

const ServicesOverview: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center md:text-left mb-12">
          <h2 className="text-sm font-bold uppercase text-green-700">Our Services</h2>
          <h3 className="text-3xl font-bold">Roofing and Exterior Work Done Right</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <h4 className="text-xl font-bold mb-2">{service.title}</h4>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
