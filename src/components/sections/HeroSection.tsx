import React from "react";

export const HeroSection: React.FC = () => {
  return (
    <section className="bg-gray-200 py-20">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to My Portfolio</h1>
        <p className="text-lg mb-8">Showcasing my work and skills in web development.</p>
        <a href="#portfolio" className="bg-blue-500 text-white py-2 px-4 rounded">View My Work</a>
      </div>
    </section>
  );
};