import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, phone, service, details }),
      });

      if (response.ok) {
        setStatus('Thank you for your request! We will get back to you shortly.');
        setName('');
        setEmail('');
        setPhone('');
        setService('');
        setDetails('');
      } else {
        setStatus('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('An error occurred. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h2 className="text-sm font-bold uppercase text-green-700">Free Estimate</h2>
            <h3 className="text-3xl font-bold mb-4">Start Your Project Today</h3>
            <p className="text-gray-600">Tell us about your roofing or remodeling needs and we'll provide a fast, no-obligation estimate.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-bold mb-2">Full Name</label>
                <input type="text" id="name" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700" required />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-bold mb-2">Email</label>
                <input type="email" id="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700" required />
              </div>
              <div className="mb-4">
                <label htmlFor="phone" className="block text-sm font-bold mb-2">Phone Number</label>
                <input type="tel" id="phone" placeholder="(###) ###-####" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700" required />
              </div>
              <div className="mb-4">
                <label htmlFor="service" className="block text-sm font-bold mb-2">Service Needed</label>
                <select id="service" value={service} onChange={(e) => setService(e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700" required>
                  <option value="" disabled>Choose a service</option>
                  <option value="roofing">Roofing</option>
                  <option value="siding">Siding</option>
                  <option value="windows">Windows</option>
                  <option value="remodeling">Remodeling</option>
                </select>
              </div>
              <div className="mb-6">
                <label htmlFor="details" className="block text-sm font-bold mb-2">Project Details</label>
                <textarea id="details" placeholder="Tell us about your project" value={details} onChange={(e) => setDetails(e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700" rows={4} required></textarea>
              </div>
              <div className="text-center">
                <button type="submit" className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300">Submit Request</button>
                {status && <p className="mt-4 text-center">{status}</p>}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};


export default ContactForm;
