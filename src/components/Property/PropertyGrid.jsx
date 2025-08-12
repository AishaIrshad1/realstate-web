import React, { useState, useMemo } from 'react';
import PropertyCard from './PropertyCard';
import SearchFilters from '../UI/SearchFilters';
import { filterProperties } from '../../data/properties';

const PropertyGrid = ({ properties, showFilters = true, title = "Properties" }) => {
  const [filters, setFilters] = useState({});
  
  const filteredProperties = useMemo(() => {
    if (Object.keys(filters).length === 0 || Object.values(filters).every(val => !val)) {
      return properties;
    }
    return filterProperties(filters).filter(prop => properties.some(p => p.id === prop.id));
  }, [properties, filters]);

  return (
    <div className="space-y-8">
      {showFilters && (
        <SearchFilters onFilter={setFilters} />
      )}
      
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {title}
        </h2>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {filteredProperties.length} propert{filteredProperties.length !== 1 ? 'ies' : 'y'} found
        </div>
      </div>

      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="bg-gray-100 dark:bg-gray-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
            No properties found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search filters to find more properties.
          </p>
        </div>
      )}
    </div>
  );
};

export default PropertyGrid;