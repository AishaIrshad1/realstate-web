import React from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../Property/PropertyCard';
import Button from '../UI/Button';
import { ArrowRight, Star } from 'lucide-react';

const FeaturedProperties = ({ properties }) => {
  const featuredProperties = properties.filter(property => property.featured).slice(0, 3);

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-orange-100 dark:bg-orange-900/30 rounded-full text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
            <Star className="h-4 w-4 mr-2" />
            Featured Properties
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Handpicked Properties for You
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover our carefully selected premium properties that offer exceptional value and unique features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/buy">
            <Button size="lg" variant="outline" className="group">
              View All Properties
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;