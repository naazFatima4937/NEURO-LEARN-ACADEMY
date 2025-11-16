import React from 'react';

const AboutUs = () => {
  return (
    <section className="section section-gray">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title text-left">
              <span className="gradient-text-purple">About NeuroLearn Academy</span>
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              We believe that high-quality education should be accessible to everyone, regardless of their background or circumstances. Our mission is to democratize learning through innovative technology and expert instruction.
            </p>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Founded by a team of passionate educators and industry professionals, we're committed to creating learning experiences that are engaging, practical, and truly transformative.
            </p>
            <div className="flex space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">50K+</div>
                <div className="text-gray-400 text-sm">Students</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">200+</div>
                <div className="text-gray-400 text-sm">Courses</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-400">95%</div>
                <div className="text-gray-400 text-sm">Success Rate</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Students Collaborating" 
              className="rounded-3xl shadow-2xl w-full"
            />
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl shadow-2xl transform rotate-12"></div>
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl shadow-2xl transform -rotate-12"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;