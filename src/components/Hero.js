import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="hero-bg-overlay">
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        <div className="hero-orb hero-orb-3"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-grid">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="gradient-text-purple">Unlock Your</span>
              <br />
              <span className="gradient-text-blue">Learning Potential</span>
            </h1>
            <p className="text-gray mb-6" style={{ fontSize: '1.25rem' }}>
              Transform your career with cutting-edge courses taught by industry experts. 
              Join thousands of students who've accelerated their learning journey with us.
            </p>
            
            <div className="flex gap-4 mb-6" style={{ flexWrap: 'wrap' }}>
              <Link to="/courses" className="btn btn-primary">
                Start Learning Now
              </Link>
              <button className="btn btn-secondary">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Watch Intro
              </button>
            </div>
            
            <div className="stats">
              <div className="stat-item">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="star" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray">4.9/5</span>
              </div>
              <div className="stat-item text-gray">
                <span style={{ color: '#8b5cf6', fontWeight: '600' }}>10,000+</span> Happy Students
              </div>
            </div>
          </div>
          
          <div className="hero-image-container">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
              alt="Tech Professional" 
              className="hero-image"
            />
            <div className="hero-decoration hero-dec-1"></div>
            <div className="hero-decoration hero-dec-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;