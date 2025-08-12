import React from 'react';
import Hero from '../components/Home/Hero';
import FeaturedProperties from '../components/Home/FeaturedProperties';
import Testimonials from '../components/Home/Testimonials';
import Newsletter from '../components/Home/Newsletter';
import { properties } from '../data/properties';

const Home = () => {
  return (
    <div>
      <Hero />
      <FeaturedProperties properties={properties} />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

export default Home;