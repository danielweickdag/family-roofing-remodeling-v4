import React from 'react';

const services = [
  {
    title: 'Residential Services',
    description: 'We help homeowners maintain safe, beautiful, weather-protected homes with expert roofing, siding, and concrete solutions.',
  },
  {
    title: 'Commercial Services',
    description: 'Our team supports businesses with durable systems and efficient scheduling to reduce disruption and maximize property performance.',
  },
];

const DualServices: React.FC = () => {
  return (
    <section className="py-20 bg-green-800 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-green-700 p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DualServices;
