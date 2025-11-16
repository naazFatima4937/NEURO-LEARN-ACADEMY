import React from 'react';
import Hero from '../components/Hero';
import WhyDifferent from '../components/WhyDifferent';
import PopularCourses from '../components/PopularCourses';
import AboutUs from '../components/AboutUs';
import Instructors from '../components/Instructors';
import Testimonials from '../components/Testimonials';
import JoinUs from '../components/JoinUs';

const Home = () => {
  return (
    <div>
      <Hero />
      <WhyDifferent />
      <PopularCourses />
      <AboutUs />
      <Instructors />
      <Testimonials />
      <JoinUs />
    </div>
  );
};

export default Home;