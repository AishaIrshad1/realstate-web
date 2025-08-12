import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PropertyGrid from '../components/Property/PropertyGrid';
import { properties } from '../data/properties';

const Buy = () => {
  const location = useLocation();
  const [initialFilters, setInitialFilters] = useState({});

  const buyProperties = properties.filter(property => property.status === 'sale');

  useEffect(() => {
    if (location.state?.searchQuery) {
      setInitialFilters({
        location: location.state.searchQuery,
        status: 'sale'
      });
    } else {
      setInitialFilters({ status: 'sale' });
    }
  }, [location.state]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Properties for Sale
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            Discover your dream home from our extensive collection of properties for sale. 
            Use our advanced filters to find exactly what you're looking for.
          </p>
        </div>
        
        <PropertyGrid 
          properties={buyProperties} 
          title="Available Properties"
          showFilters={true}
        />
      </div>
    </div>
  );
};

export default Buy;