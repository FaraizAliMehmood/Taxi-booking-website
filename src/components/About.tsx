import React from 'react';
import { Award, Users, Car, MapPin } from 'lucide-react';

const stats = [
  { icon: Users, number: '50,000+', label: 'Happy Customers' },
  { icon: Car, number: '500+', label: 'Professional Drivers' },
  { icon: MapPin, number: '25+', label: 'Service Areas' },
  { icon: Award, number: '10+', label: 'Years Experience' }
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              London's Most Trusted Minicab Service
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              For over a decade, MiniCab has been providing reliable, safe, and affordable 
              transportation services across London. Our commitment to excellence has made us 
              the preferred choice for thousands of customers.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With a fleet of modern vehicles and professional drivers, we ensure every 
              journey is comfortable, safe, and punctual. Whether it's a quick trip across 
              town or an important airport transfer, we've got you covered.
            </p>
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900">{stat.number}</div>
                    <div className="text-gray-600 mt-1">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className=" bg-blue-500 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Our Mission</h3>
              <p className="text-lg opacity-90 mb-6 leading-relaxed">
                To provide safe, reliable, and affordable transportation services while 
                maintaining the highest standards of customer care and professional excellence.
              </p>
              <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
                <h4 className="text-lg font-semibold mb-3">What Makes Us Different?</h4>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Licensed & Insured Drivers
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Modern Fleet of Vehicles
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Competitive Pricing
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    24/7 Customer Support
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}