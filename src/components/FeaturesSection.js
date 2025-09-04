import React from 'react';
//import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
//import { faRoute, faUtensils, faHotel, faTheaterMasks, faBus, faWallet } from '@fortawesome/free-solid-svg-icons';
import '@fortawesome/fontawesome-free/css/all.min.css'; 

export const features = [
  {
    id: 1,
   
 
    title: "Personalized Itineraries",
    description: "AI-powered itinerary planning based on your preferences, budget, and travel style. Get perfectly balanced schedules.",
    benefits: [
      "Smart duration planning",
      "Local hidden gems included",
      "Adjustable on the go"
    ]
  },
  {
    id: 2,
   
    
    title: "Curated Food Experiences",
    description: "Discover authentic local cuisine with recommendations based on your dietary preferences and taste profile.",
    benefits: [
      "Regional specialties highlighted",
      "Dietary restrictions respected",
      "Local food tours available"
    ]
  },
  {
    id: 3,
 
    title: "Handpicked Accommodations",
    description: "From luxury heritage hotels to authentic homestays, we curate accommodations that enhance your Indian experience.",
    benefits: [
      "Verified quality and service",
      "Best location guarantees",
      "Special rates negotiated"
    ]
  },
  {
    id: 4,


    title: "Cultural Immersion",
    description: "Connect with local communities and experience authentic cultural activities, festivals, and traditions.",
    benefits: [
      "Traditional art workshops",
      "Festival calendar integration",
      "Community-based experiences"
    ]
  },
  {
    id: 5,
    
   
    title: "Seamless Transportation",
    description: "Navigate India with ease. We arrange the most efficient and comfortable transport options between destinations.",
    benefits: [
      "Best suggestions for transport",
      "Train journey experiences",
      "24/7 transport support"
    ]
  },
  {
    id: 6,
    
    
    title: "Smart Budgeting",
    description: "Our platform optimizes your travel budget, ensuring you get the best value without compromising on experiences.",
    benefits: [
      "Budget tracking features",
      "Price comparison insights",
      "Cost-saving recommendations"
    ]
  }
];

const FeatureCard = ({ title, description, benefits }) => {
  return (
    <div className="bg-yellow-300 rounded-lg shadow-lg p-6">
      <h3 className="text-xl text-blue-900 font-semibold mb-2">{title}</h3>
      <p className="text-gray-900 mb-4">{description}</p>
      <ul className="list-disc list-inside">
        {benefits.map((benefit, index) => (
          <li key={index} className="text-gray-900">{benefit}</li>
        ))}
      </ul>
    </div>
  );
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-16 bg-gradient-to-br from-indianPurple/5 to-saffron/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block text-saffron font-semibold mb-2">WHY CHOOSE US</span>
          <h2 className="text-3xl md:text-4xl font-bold font-playfair text-indianPurple mb-4">Experience India Like Never Before</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Our AI-powered platform crafts personalized itineraries, so you can focus on creating memories while we handle the details.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <FeatureCard 
              key={feature.id}

              title={feature.title}
              description={feature.description}
              benefits={feature.benefits}
            />
          ))}
        </div>
      </div>
    </section>
  );
}