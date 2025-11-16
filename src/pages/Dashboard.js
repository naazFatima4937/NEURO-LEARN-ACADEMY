import React from 'react';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const enrolledCourses = [
    {
      id: 1,
      title: "Full Stack Web Development",
      progress: 65,
      instructor: "Sarah Chen",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 2,
      title: "UI/UX Design Masterclass",
      progress: 30,
      instructor: "Emma Thompson",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    }
  ];

  return (
    <div style={{ paddingTop: '80px' }} className="section section-dark">
      <div className="container">
        <h1 className="text-4xl font-bold mb-2 text-white">Welcome back, {user.firstName}!</h1>
        <p className="text-gray-400 mb-8">Continue your learning journey</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card">
            <h2 className="text-2xl font-bold mb-6 text-white">My Courses</h2>
            <div className="space-y-6">
              {enrolledCourses.map(course => (
                <div key={course.id} className="flex items-center space-x-4 p-4 bg-gray-700 rounded-xl">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">{course.title}</h3>
                    <p className="text-gray-400 text-sm">{course.instructor}</p>
                    <div className="w-full bg-gray-600 rounded-full h-2 mt-2">
                      <div 
                        className="bg-purple-500 h-2 rounded-full" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-300">{course.progress}% Complete</span>
                  </div>
                  <button className="btn btn-primary" style={{ padding: '8px 16px' }}>
                    Continue
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="card">
            <h2 className="text-2xl font-bold mb-6 text-white">Profile Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Enrolled Courses</span>
                <span className="text-white">2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Completed Courses</span>
                <span className="text-white">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Learning Hours</span>
                <span className="text-white">24.5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Certificates</span>
                <span className="text-white">0</span>
              </div>
            </div>
            
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4 text-white">Recent Activity</h3>
              <div className="space-y-3">
                <div className="text-sm text-gray-400">
                  Completed "React Fundamentals" lesson
                </div>
                <div className="text-sm text-gray-400">
                  Started "Node.js Backend Development"
                </div>
                <div className="text-sm text-gray-400">
                  Earned "JavaScript Basics" badge
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;