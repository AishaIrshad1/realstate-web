import React from 'react';
import { Users, Award, MapPin, Clock, Target, Heart, TrendingUp, Shield } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Properties Sold', value: '2,500+', icon: Award },
    { label: 'Happy Clients', value: '3,000+', icon: Users },
    { label: 'Cities Covered', value: '25+', icon: MapPin },
    { label: 'Years Experience', value: '15+', icon: Clock }
  ];

  const values = [
    {
      icon: Target,
      title: 'Focused Excellence',
      description: 'We focus on delivering exceptional results by understanding your unique needs and exceeding expectations.'
    },
    {
      icon: Heart,
      title: 'Client-Centered Service',
      description: 'Your satisfaction is our priority. We build lasting relationships through trust, transparency, and dedicated support.'
    },
    {
      icon: TrendingUp,
      title: 'Market Expertise',
      description: 'Our deep market knowledge and data-driven insights help you make informed real estate decisions.'
    },
    {
      icon: Shield,
      title: 'Trusted Partnership',
      description: 'With proven track record and professional integrity, we\'re your reliable partner in real estate.'
    }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Lead Agent',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'With over 15 years in real estate, Sarah leads our team with passion and expertise.'
    },
    {
      name: 'Michael Chen',
      role: 'Senior Sales Agent',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Michael specializes in luxury properties and has closed over $50M in sales.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Property Manager',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Emily manages our rental portfolio and ensures excellent tenant experiences.'
    },
    {
      name: 'David Thompson',
      role: 'Market Analyst',
      image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'David provides market insights and investment analysis to guide client decisions.'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-emerald-900 py-24">
        <div className="absolute inset-0">
          <img 
            src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920" 
            alt="Team" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            About RealEstate
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            We're passionate about helping people find their perfect home. With years of experience 
            and deep market knowledge, we make real estate dreams come true.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full mb-4">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Our Mission & Vision
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                At RealEstate Pro, we believe everyone deserves to find their perfect home. Our mission is to 
                simplify the real estate process, provide expert guidance, and deliver exceptional results that 
                exceed expectations.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                We envision a future where buying, selling, or renting property is transparent, efficient, 
                and stress-free. Through innovation, integrity, and personalized service, we're making that 
                vision a reality.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Our Mission" 
                className="rounded-lg shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-emerald-500/20 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              These principles guide everything we do and define who we are as a company.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const pastelBackgrounds = [
                'bg-pink-100 dark:bg-pink-900',
                'bg-green-100 dark:bg-green-900',
                'bg-yellow-100 dark:bg-yellow-900',
                'bg-purple-100 dark:bg-purple-900'
              ];
              
              return (
                <div 
                  key={index} 
                  className={`${pastelBackgrounds[index]} rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 text-center`}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full mb-4">
                    <value.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our experienced professionals are dedicated to providing you with the best real estate service.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div 
                key={index} 
                className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
