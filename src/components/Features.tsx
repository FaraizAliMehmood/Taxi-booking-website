import React from 'react';
import { Shield, Clock, CreditCard, MapPin, Star, Headphones } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Safety First',
    description: 'All drivers are vetted and vehicles regularly inspected'
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Round-the-clock service whenever you need a ride'
  },
  {
    icon: CreditCard,
    title: 'Easy Payments',
    description: 'Multiple payment options including cards and digital wallets'
  },
  {
    icon: MapPin,
    title: 'GPS Tracking',
    description: 'Real-time tracking for your safety and convenience'
  },
  {
    icon: Star,
    title: 'Top Rated',
    description: '4.9/5 average rating from thousands of satisfied customers'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Dedicated customer support team ready to help anytime'
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose MiniCab?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing the best transportation experience with features that matter most
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                  <IconComponent className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}