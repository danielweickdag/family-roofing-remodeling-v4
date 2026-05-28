import React from 'react';

const features = [
  {
    title: 'Licensed & Bonded',
    description: 'Reliable professionals committed to safety, quality, and compliance.',
  },
  {
    title: 'Residential & Commercial',
    description: 'Complete exterior service solutions for homeowners and businesses.',
  },
  {
    title: 'Fast Turnaround',
    description: 'Efficient project timelines without sacrificing attention to detail.',
  },
];

const KeyFeatures: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center">
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;
