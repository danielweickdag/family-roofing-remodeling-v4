import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <h2 className="text-sm font-bold uppercase text-green-700">Why Choose Us</h2>
            <h3 className="text-3xl font-bold mb-4">Family-Owned Service You Can Trust</h3>
            <p className="text-gray-700 mb-6">
              At Family Roofing and Remodeling, we combine experienced workmanship with personalized service. From small repairs to full-scale exterior projects, our team delivers dependable results with honest communication every step of the way.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Licensed and bonded crew</li>
              <li>Clear pricing and detailed project scopes</li>
              <li>Quality materials and proven installation methods</li>
              <li>Commitment to customer satisfaction</li>
            </ul>
          </div>
          <div className="bg-green-800 text-white p-8 rounded-lg shadow-lg">
            <h4 className="text-xl font-bold mb-4">Need urgent repairs?</h4>
            <p className="mb-6">Call us today for quick roof assessments and same-day consultation availability.</p>
            <a href="#" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">Call Now</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
