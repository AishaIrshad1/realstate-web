import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PropertyGrid from '../components/Property/PropertyGrid';
import { properties } from '../data/properties';

const Rent = () => {
  const location = useLocation();
  const [initialFilters, setInitialFilters] = useState({});

  const rentProperties = properties.filter(property => property.status === 'rent');

  useEffect(() => {
    if (location.state?.searchQuery) {
      setInitialFilters({
        location: location.state.searchQuery,
        status: 'rent'
      });
    } else {
      setInitialFilters({ status: 'rent' });
    }
  }, [location.state]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Properties for Rent
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            Find your perfect rental property from our curated selection of apartments, 
            houses, and condos available for rent in prime locations.
          </p>
        </div>
        
        <PropertyGrid 
          properties={rentProperties} 
          title="Available Rentals"
          showFilters={true}
        />
      </div>
    </div>
  );
};

export default Rent;