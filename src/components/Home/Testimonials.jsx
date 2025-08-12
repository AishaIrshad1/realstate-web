import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/testimonials';

const pastelBgLight = [
  'bg-pink-50',
  'bg-blue-50',
  'bg-green-50',
  'bg-yellow-50',
];

const pastelBgDark = [
  'dark:bg-pink-900',
  'dark:bg-blue-900',
  'dark:bg-green-900',
  'dark:bg-yellow-900',
];

const pastelBorderLight = [
  'border-pink-200',
  'border-blue-200',
  'border-green-200',
  'border-yellow-200',
];

const pastelBorderDark = [
  'dark:border-pink-700',
  'dark:border-blue-700',
  'dark:border-green-700',
  'dark:border-yellow-700',
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
            <Quote className="h-4 w-4 mr-2" />
            Client Testimonials
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Real stories from real people who found their dream homes with our help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={testimonial.id}
              className={`
                rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border
                ${pastelBgLight[idx % pastelBgLight.length]} ${pastelBgDark[idx % pastelBgDark.length]}
                ${pastelBorderLight[idx % pastelBorderLight.length]} ${pastelBorderDark[idx % pastelBorderDark.length]}
              `}
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>

              <blockquote className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                "{testimonial.text}"
              </blockquote>

              <div className="flex items-center">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover mr-3"
                />
                <div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
