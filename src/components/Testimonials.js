import React from 'react';

const Testimonials = () => {
  return (
    <section className="section section-gray">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="section-title">
            <span className="gradient-text-blue">What Our Students Say</span>
          </h2>
        </div>
        
        <div className="testimonial-card">
          <div className="testimonial-content">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
              alt="Student" 
              className="w-24 h-24 rounded-full"
            />
            <div className="flex-1">
              <div className="flex justify-center md:justify-start mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              <p className="testimonial-text">
                "NeuroLearn Academy completely transformed my career. The hands-on projects and expert mentorship helped me land my dream job as a full-stack developer within 3 months!"
              </p>
              <div className="mt-6">
                <h4 className="text-xl font-bold text-white">Alex Johnson</h4>
                <p className="text-purple-400">Full Stack Development Graduate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;