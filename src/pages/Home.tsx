import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ServicesOverview from '../components/ServicesOverview';
import KeyFeatures from '../components/KeyFeatures';
import About from '../components/About';
import DualServices from '../components/DualServices';
import Testimonials from '../components/Testimonials';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="bg-white">
      <Header />
      <Hero />
      <ServicesOverview />
      <KeyFeatures />
      <About />
      <DualServices />
      <Testimonials />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Home;