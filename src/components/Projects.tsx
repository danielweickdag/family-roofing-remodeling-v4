import React from 'react';

const imageModules = import.meta.glob('../assets/*.jpg', { eager: true, as: 'url' });

const images = Object.values(imageModules);

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Our Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <img key={index} src={image} alt={`Project image ${index + 1}`} className="w-full h-64 object-cover rounded-lg" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
