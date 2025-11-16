const mongoose = require('mongoose');
const Course = require('./models/Course');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/neurolearn-academy';

const courses = [
  {
    title: "Full Stack Web Development",
    description: "Master modern web development with React, Node.js, and cloud deployment.",
    fullDescription: "This comprehensive course will take you from beginner to job-ready full-stack developer. You'll learn frontend development with React, backend development with Node.js and Express, database management with MongoDB, and deployment strategies. By the end of this course, you'll have built multiple real-world projects and have the skills to land your first developer job.",
    category: "Development",
    price: 199,
    instructor: {
      name: "Sarah Chen",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    duration: "12 weeks",
    level: "Intermediate",
    rating: 4.8,
    studentsEnrolled: 1250,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    featured: true,
    curriculum: [
      {
        week: 1,
        title: "HTML5 & CSS3 Fundamentals",
        topics: ["Semantic HTML", "CSS Grid & Flexbox", "Responsive Design"]
      },
      {
        week: 2,
        title: "JavaScript Basics",
        topics: ["ES6+ Syntax", "DOM Manipulation", "Async Programming"]
      },
      {
        week: 3,
        title: "React Fundamentals",
        topics: ["Components & Props", "State Management", "Hooks"]
      }
    ]
  },
  {
    title: "Data Science & Machine Learning",
    description: "Learn to build intelligent systems with Python, TensorFlow, and real-world projects.",
    fullDescription: "Dive into the world of data science and machine learning with this comprehensive course. You'll master Python for data analysis, learn statistical modeling, explore machine learning algorithms, and work with TensorFlow and PyTorch. Through hands-on projects with real datasets, you'll gain the skills needed to solve complex data problems and build intelligent systems.",
    category: "Data Science",
    price: 249,
    instructor: {
      name: "Dr. Michael Rodriguez",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    duration: "16 weeks",
    level: "Advanced",
    rating: 4.9,
    studentsEnrolled: 890,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    featured: true,
    curriculum: [
      {
        week: 1,
        title: "Python for Data Science",
        topics: ["NumPy", "Pandas", "Data Visualization"]
      },
      {
        week: 2,
        title: "Statistical Analysis",
        topics: ["Probability", "Hypothesis Testing", "Regression"]
      }
    ]
  },
  {
    title: "UI/UX Design Masterclass",
    description: "Create stunning user interfaces and experiences with modern design tools.",
    fullDescription: "Transform your design skills with this comprehensive UI/UX masterclass. Learn design thinking principles, master Figma and Adobe XD, create wireframes and prototypes, and understand user research methodologies. You'll build a professional portfolio with real-world projects and learn from industry experts with experience at top tech companies.",
    category: "Design",
    price: 179,
    instructor: {
      name: "Emma Thompson",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    duration: "10 weeks",
    level: "Beginner",
    rating: 4.7,
    studentsEnrolled: 1560,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    featured: true,
    curriculum: [
      {
        week: 1,
        title: "Design Fundamentals",
        topics: ["Color Theory", "Typography", "Layout Principles"]
      },
      {
        week: 2,
        title: "Figma Mastery",
        topics: ["Components", "Auto Layout", "Prototyping"]
      }
    ]
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing courses
    await Course.deleteMany({});
    console.log('Cleared existing courses');

    // Insert new courses
    await Course.insertMany(courses);
    console.log('Database seeded successfully');

    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
  }
}

seedDatabase();