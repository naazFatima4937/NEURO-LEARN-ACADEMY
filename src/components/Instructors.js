import React from 'react';

const Instructors = () => {
  const instructors = [
    {
      name: "Sarah Chen",
      role: "Full Stack Developer",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Former Google engineer with 8+ years of experience in web development and mentoring.",
      borderColor: "#8b5cf6"
    },
    {
      name: "Dr. Michael Rodriguez",
      role: "Data Scientist",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "PhD in Computer Science and lead data scientist at a Fortune 500 company.",
      borderColor: "#3b82f6"
    },
    {
      name: "Emma Thompson",
      role: "UI/UX Designer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Award-winning designer with experience at Apple and leading design agencies.",
      borderColor: "#ec4899"
    }
  ];

  return (
    <section className="section section-dark">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="section-title">
            <span className="gradient-text-pink">Meet Our Expert Instructors</span>
          </h2>
          <p className="section-subtitle">
            Learn from the best in the industry with years of real-world experience
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {instructors.map((instructor, index) => (
            <div key={index} className="instructor-card">
              <img 
                src={instructor.image} 
                alt={instructor.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4"
                style={{ borderColor: instructor.borderColor }}
              />
              <h3 className="text-xl font-bold mb-2 text-white">{instructor.name}</h3>
              <p className="mb-4" style={{ color: instructor.borderColor }}>
                {instructor.role}
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                {instructor.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Instructors;