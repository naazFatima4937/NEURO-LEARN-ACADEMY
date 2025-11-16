import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const PopularCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get('/api/courses/featured');
        setCourses(response.data);
      } catch (error) {
        console.error('Error fetching courses:', error);
        // Fallback to mock data if API fails
        setCourses([
          {
            _id: 1,
            title: "Full Stack Web Development",
            description: "Master modern web development with React, Node.js, and cloud deployment in this comprehensive course.",
            category: "Development",
            price: 199,
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            instructor: { name: "Sarah Chen" },
            rating: 4.8
          },
          {
            _id: 2,
            title: "Data Science & Machine Learning",
            description: "Learn to build intelligent systems with Python, TensorFlow, and real-world data analysis projects.",
            category: "Data Science",
            price: 249,
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            instructor: { name: "Dr. Michael Rodriguez" },
            rating: 4.9
          },
          {
            _id: 3,
            title: "UI/UX Design Masterclass",
            description: "Create stunning user interfaces and experiences with Figma, prototyping, and design thinking principles.",
            category: "Design",
            price: 179,
            image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            instructor: { name: "Emma Thompson" },
            rating: 4.7
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Development': return 'badge-purple';
      case 'Data Science': return 'badge-blue';
      case 'Design': return 'badge-pink';
      default: return 'badge-purple';
    }
  };

  if (loading) {
    return (
      <section className="section section-dark">
        <div className="container">
          <div className="text-center">
            <p className="text-gray-400">Loading courses...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section section-dark">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="section-title">
            <span className="gradient-text-blue">Most Popular & Demanded Courses</span>
          </h2>
          <p className="section-subtitle">
            Join thousands of students mastering in-demand skills with our top-rated courses
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map(course => (
            <div key={course._id} className="course-card">
              <img 
                src={course.image} 
                alt={course.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className={`badge ${getCategoryColor(course.category)}`}>
                    {course.category}
                  </span>
                  <span className="text-yellow-400 font-semibold">${course.price}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{course.title}</h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {course.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <img 
                      src={course.instructor.image || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"} 
                      alt={course.instructor.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="text-gray-300 text-sm">{course.instructor.name}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                    <span className="text-gray-300 text-sm">{course.rating}</span>
                  </div>
                </div>
                <Link 
                  to={`/courses/${course._id}`}
                  className={`btn btn-primary btn-full`}
                >
                  View Course
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/courses" className="btn btn-secondary">
            View All Courses
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularCourses;