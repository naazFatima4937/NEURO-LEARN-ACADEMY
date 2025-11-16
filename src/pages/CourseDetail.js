import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(`/api/courses/${id}`);
        setCourse(response.data);
      } catch (error) {
        console.error('Error fetching course:', error);
        // Fallback to mock data
        setCourse({
          _id: id,
          title: "Full Stack Web Development",
          description: "Master modern web development with React, Node.js, and cloud deployment.",
          fullDescription: "This comprehensive course will take you from beginner to job-ready full-stack developer. You'll learn frontend development with React, backend development with Node.js and Express, database management with MongoDB, and deployment strategies. By the end of this course, you'll have built multiple real-world projects and have the skills to land your first developer job.",
          category: "Development",
          price: 199,
          image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
          instructor: {
            name: "Sarah Chen",
            image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
          },
          rating: 4.8,
          duration: "12 weeks",
          level: "Intermediate",
          studentsEnrolled: 1250,
          curriculum: [
            { week: 1, title: "HTML5 & CSS3 Fundamentals", topics: ["Semantic HTML", "CSS Grid & Flexbox", "Responsive Design"] },
            { week: 2, title: "JavaScript Basics", topics: ["ES6+ Syntax", "DOM Manipulation", "Async Programming"] },
            { week: 3, title: "React Fundamentals", topics: ["Components & Props", "State Management", "Hooks"] }
          ]
        });
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) {
    return (
      <div style={{ paddingTop: '80px' }} className="section-dark">
        <div className="container">
          <div className="text-center">
            <p className="text-gray-400">Loading course details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div style={{ paddingTop: '80px' }} className="section-dark">
        <div className="container">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white">Course not found</h1>
            <Link to="/courses" className="btn btn-primary mt-4">
              Back to Courses
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '80px' }} className="section-dark">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <img 
              src={course.image} 
              alt={course.title}
              className="w-full h-64 lg:h-96 object-cover rounded-3xl mb-6"
            />
            <h1 className="text-4xl font-bold mb-4 text-white">{course.title}</h1>
            <p className="text-gray-300 text-lg mb-6">{course.fullDescription}</p>
            
            <div className="card mb-6">
              <h3 className="text-2xl font-bold mb-4 text-white">Curriculum</h3>
              <div className="space-y-4">
                {course.curriculum && course.curriculum.map((week, index) => (
                  <div key={index} className="border-l-4 border-purple-500 pl-4">
                    <h4 className="text-lg font-semibold text-white">Week {week.week}: {week.title}</h4>
                    <ul className="list-disc list-inside text-gray-300 mt-2">
                      {week.topics.map((topic, topicIndex) => (
                        <li key={topicIndex}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="text-center mb-6">
              <span className="badge badge-purple text-lg">{course.category}</span>
              <div className="text-3xl font-bold text-yellow-400 mt-4">${course.price}</div>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-400">Instructor</span>
                <span className="text-white">{course.instructor.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Duration</span>
                <span className="text-white">{course.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Level</span>
                <span className="text-white">{course.level}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Students</span>
                <span className="text-white">{course.studentsEnrolled?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Rating</span>
                <span className="text-white">{course.rating}/5</span>
              </div>
            </div>
            
            <button className="btn btn-primary btn-full mb-4">
              Enroll Now
            </button>
            <Link to="/courses" className="btn btn-secondary btn-full">
              Back to Courses
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;