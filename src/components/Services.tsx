import React from 'react';
import { Car, Users, Truck, Zap } from 'lucide-react';

const services = [
  {
    icon: Car,
    title: 'Standard Rides',
    description: 'Comfortable and affordable rides for everyday travel',
    price: 'From £2.50/mile',
    features: ['Up to 4 passengers', 'Air conditioning', 'GPS tracking', 'Card payment']
  },
  {
    icon: Users,
    title: 'Group Travel',
    description: 'Spacious vehicles for larger groups and families',
    price: 'From £3.50/mile',
    features: ['Up to 8 passengers', 'Extra luggage space', 'Premium comfort', 'Multiple stops']
  },
  {
    icon: Truck,
    title: 'Airport Transfer',
    description: 'Reliable airport transfers with flight monitoring',
    price: 'From £35 fixed',
    features: ['Flight tracking', 'Meet & greet', 'Free waiting time', '24/7 service']
  },
  {
    icon: Zap,
    title: 'Express Service',
    description: 'Fast and efficient rides when time is critical',
    price: 'From £4.00/mile',
    features: ['Priority booking', 'Fastest routes', 'Immediate pickup', 'Premium vehicles']
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our range of transportation services designed to meet your specific needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <IconComponent className="h-8 w-8 text-blue-600" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="text-2xl font-bold text-blue-600 mb-6">{service.price}</div>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold">
                  Select Service
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}