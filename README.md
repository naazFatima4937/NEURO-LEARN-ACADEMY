# NeuroLearn Academy

A modern, full-stack MERN e-learning platform built with custom CSS, featuring user authentication, interactive course management, and a beautiful responsive design.

## Features

### Frontend
- React.js with modern hooks and functional components
- Custom CSS - No Tailwind or Bootstrap dependencies
- Responsive Design - Mobile-first approach
- React Router for seamless navigation
- Axios for API communication
- Interactive UI with hover effects and animations

### Backend
- Node.js & Express.js RESTful API
- MongoDB with Mongoose ODM
- JWT Authentication with secure token management
- Password Hashing with bcryptjs
- CORS enabled for cross-origin requests

### Key Functionality
- User Registration & Login
- Course Browsing & Details
- Instructor Profiles
- Featured Courses
- Fully Responsive Design
- Fast Performance
- Beautiful Gradient Animations

## Tech Stack

Frontend:
- React.js
- Custom CSS
- React Router DOM
- Axios
- Context API

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- CORS

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Quick Start

1. Clone the repository
bash
git clone https://github.com/yourusername/neurolearn-academy.git
cd neurolearn-academy


2. Install dependencies
bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..


3. Environment Setup
bash
# Create .env file in server directory
cd server
echo "MONGODB_URI=mongodb://localhost:27017/neurolearn-academy
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
PORT=5000" > .env


4. Seed the Database
bash
cd server
node seed.js


5. Run the Application
bash
# Run both frontend and backend concurrently
npm run dev


### Alternative: Run Separately

Terminal 1 - Backend:
bash
cd server
npm run dev


Terminal 2 - Frontend:
bash
npm start


## Access Points

- Frontend Application: http://localhost:3000
- Backend API: http://localhost:5000/api
- API Documentation: Available in /api endpoints

## Project Structure


neuro-learn-academy/
├── src/
│   ├── components/     # React components
│   │   ├── Navbar.js
│   │   ├── Footer.js
│   │   ├── Hero.js
│   │   └── ...
│   ├── pages/          # Page components
│   │   ├── Home.js
│   │   ├── Courses.js
│   │   ├── Login.js
│   │   └── ...
│   ├── styles/         # Custom CSS
│   └── App.js          # Main App component
├── server/
│   ├── models/         # MongoDB models
│   │   ├── User.js
│   │   └── Course.js
│   ├── routes/         # API routes
│   │   ├── users.js
│   │   └── courses.js
│   ├── middleware/     # Custom middleware
│   ├── server.js       # Express server
│   └── seed.js         # Database seeder
└── package.json


## Custom CSS Features

- Gradient Animations - Beautiful text and background effects
- Glass Morphism - Modern card designs with backdrop blur
- Responsive Grid - Custom CSS Grid implementation
- Smooth Transitions - CSS transitions and animations
- Dark Theme - Complete dark mode design system
- Mobile-First - Responsive across all devices



## Acknowledgments

- Unsplash for beautiful images
- React community for excellent documentation
- MongoDB for robust database solutions

