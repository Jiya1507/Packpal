import { useState, useEffect } from 'react';
import { 
  FaArchway, FaHome, FaMapMarkedAlt, FaUmbrellaBeach, FaBookOpen, FaPhoneAlt,
  FaSearch, FaMapMarkerAlt, FaEye, FaBookmark, FaRegBookmark, FaList,
  FaPaperPlane, FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaPinterest, FaHeart
} from 'react-icons/fa';
import Navbar2 from './Navigation';
//import { FaList } from 'react-icons/fa';

const IndianTravelGuide = () => {
  // Destinations data
  const destinations = [
    {
      id: 1,
      name: "Delhi",
      state: "Delhi",
      image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      thingsToDo: [
        "Visit Red Fort and India Gate",
        "Explore Chandni Chowk street food",
        "See Qutub Minar and Humayun's Tomb",
        "Shop at Dilli Haat",
        "Experience Akshardham Temple"
      ]
    },
    {
      id: 2,
      name: "Mumbai",
      state: "Maharashtra",
      image: "https://media.istockphoto.com/id/1390163309/photo/beautiful-gateway-of-india-near-taj-palace-hotel-on-the-mumbai-harbour-with-many-jetties-on.webp?a=1&b=1&s=612x612&w=0&k=20&c=bEMo0pOTW9Ksg5ybFwQQmL6GhR3CQsBXty_nei4yImY=",
      thingsToDo: [
        "See Gateway of India",
        "Visit Elephanta Caves",
        "Walk along Marine Drive",
        "Explore Colaba Causeway",
        "Take a tour of Bollywood studios"
      ]
    },
    {
      id: 3,
      name: "Ahmedabad",
      state: "Gujarat",
      image: "https://media.istockphoto.com/id/1424699305/photo/atal-bridge-at-the-sabarmati-riverfront-in-ahmedabad.webp?a=1&b=1&s=612x612&w=0&k=20&c=fgzu_FinWauHFjjSEBD7o8rVxtWLCdoVh2XTP6tWcBI=",
      thingsToDo: [
        "Visit Sabarmati Ashram",
        "Explore Adalaj Stepwell",
        "See Sidi Saiyyed Mosque",
        "Shop at Law Garden Night Market",
        "Experience Kankaria Lake"
      ]
    },
    {
      id: 4,
      name: "Jaipur",
      state: "Rajasthan",
      image: "https://images.unsplash.com/photo-1477586957327-847a0f3f4fe3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8amFpcHVyfGVufDB8MHwwfHx8Mg%3D%3D",
      thingsToDo: [
        "Visit Amber Fort",
        "See Hawa Mahal",
        "Explore City Palace",
        "Shop at Johari Bazaar",
        "Experience Jal Mahal"
      ]
    },
    {
      id: 5,
      name: "Varanasi",
      state: "Uttar Pradesh",
      image: "https://media.istockphoto.com/id/827065008/photo/holy-town-varanasi-and-the-river-ganges.webp?a=1&b=1&s=612x612&w=0&k=20&c=QtEgeqRAUw0e45r54qW9I79H0hxqk0_3klw_B3xD_rY=",
      thingsToDo: [
        "Attend Ganga Aarti at Dashashwamedh Ghat",
        "Take a boat ride on Ganges",
        "Visit Kashi Vishwanath Temple",
        "Explore Sarnath",
        "Experience local silk weaving"
      ]
    },
    {
      id: 6,
      name: "Goa",
      state: "Goa",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
      thingsToDo: [
          "Relax on Palolem Beach",
          "Visit Old Goa churches",
          "Try water sports at Calangute",
          "Explore Dudhsagar Falls",
          "Experience nightlife in Baga"
      ]
  },
  {
    id: 7,
    name: "Munnar",
    state: "Kerala",
    image: "https://images.unsplash.com/photo-1637066742971-726bee8d9f56?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bXVubmFyfGVufDB8MHwwfHx8Mg%3D%3D",
    thingsToDo: [
        "Visit tea plantations",
        "See Eravikulam National Park",
        "Explore Mattupetty Dam",
        "Visit Tea Museum",
        "Experience Kundala Lake"
    ]
},
{
    id: 8,
    name: "Shimla",
    state: "Himachal Pradesh",
    image: "https://images.unsplash.com/photo-1641735735000-c9719ac2740b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNoaW1sYXxlbnwwfDB8MHx8fDI%3D",
    thingsToDo: [
        "Walk on The Mall Road",
        "Visit Jakhu Temple",
        "Explore Christ Church",
        "Experience toy train ride",
        "See Summer Hill"
    ]
},
{
    id: 9,
    name: "Puducherry",
    state: "Puducherry",
    image: "https://images.unsplash.com/photo-1598677833732-7857ae95afce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHVkdWNoZXJyeXxlbnwwfDB8MHx8fDI%3D",
    thingsToDo: [
        "Explore French Quarter",
        "Visit Auroville",
        "Relax at Paradise Beach",
        "See Sri Aurobindo Ashram",
        "Experience local French cuisine"
    ]
},
{
    id: 10,
    name: "Darjeeling",
    state: "West Bengal",
    image: "https://media.istockphoto.com/id/187306825/photo/train-passing-a-garden-and-entering-fog.webp?a=1&b=1&s=612x612&w=0&k=20&c=wG0Di4eYdl12fMA8CcbsrBY7rsSkAQvf1A8_xIvt6CA=",
    thingsToDo: [
        "Ride the Darjeeling Himalayan Railway",
        "Visit Tiger Hill for sunrise",
        "Explore tea gardens",
        "See Peace Pagoda",
        "Experience local Tibetan culture"
    ]
},
{
  id: 11,
  name: "Rishikesh",
  state: "Uttarakhand",
  image: "https://images.unsplash.com/photo-1713340546638-5e30e2b7b1fe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmlzaGlrZXNofGVufDB8MHwwfHx8Mg%3D%3D",
  thingsToDo: [
      "Experience river rafting in Ganges",
      "Attend Ganga Aarti at Triveni Ghat",
      "Try yoga at Parmarth Niketan",
      "Visit Beatles Ashram",
      "Walk across Lakshman Jhula"
  ]
},
{
  id: 12,
  name: "Hampi",
  state: "Karnataka",
  image: "https://images.unsplash.com/photo-1642516863984-68fdeea5ba64?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhhbXBpfGVufDB8MHwwfHx8Mg%3D%3D",
  thingsToDo: [
      "Explore Virupaksha Temple",
      "See Vijaya Vittala Temple's stone chariot",
      "Visit Hampi Bazaar",
      "Climb Matanga Hill for sunrise",
      "See the giant Narasimha statue"
  ]
},
{
  id: 13,
  name: "Bhopal",
  state: "Madhya Pradesh",
  image: "https://images.unsplash.com/photo-1608213189166-b099855aee3c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmhvcGFsfGVufDB8MHwwfHx8Mg%3D%3D",
  thingsToDo: [
    "Visit the Buddhist Monuments at Sanchi.",
    "Explore the Madhya Pradesh Tribal Museum.",
    "Enjoy the scenic views at Upper Lake. ",
    "Take a stroll in Van Vihar National Park.",
    "Visit the Yodhasthal Museum."
  ]
},
{
  id: 14,
  name: "Kolkata",
  state: "West Bengal",
  image: "https://images.unsplash.com/photo-1536421469767-80559bb6f5e1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8a29sa2F0YXxlbnwwfDB8MHx8fDI%3D",
  thingsToDo: [
      "Visit Victoria Memorial",
      "Walk across Howrah Bridge",
      "Explore Indian Museum",
      "Try street food at Park Street",
      "Take a tram ride"
  ]
},
{
  id: 15,
  name: "Madurai",
  state: "Tamil Nadu",
  image: "https://media.istockphoto.com/id/544802960/photo/madurai-meenakshi-temple.webp?a=1&b=1&s=612x612&w=0&k=20&c=jwZCWNlxU6RssiFxaIZ4nc17hQ47YZD4q88-Xa_8T2Q=",
  thingsToDo: [
      "Visit Meenakshi Amman Temple",
      "Explore Thirumalai Nayak Palace",
      "Shop at Puthu Mandapam",
      "See Gandhi Museum",
      "Try local Jigarthanda drink"
  ]
},
{
  id: 16,
  name: "Rann of Kutch",
  state: "Gujarat",
  image: "https://images.unsplash.com/photo-1670688599212-737088d7bbd5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmFubnxlbnwwfDB8MHx8fDI%3D",
  thingsToDo: [
      "Visit during Rann Utsav (cultural festival)",
      "See the white salt desert at sunset",
      "Explore Kutch handicraft villages",
      "Stay in traditional Bhunga mud houses",
      "Try Kutchi dabeli and other local cuisine"
  ]
},
{
  id: 17,
  name: "Puri",
  state: "Odisha",
  image: "https://images.unsplash.com/photo-1706790574525-d218c4c52b5c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHVyaXxlbnwwfDB8MHx8fDI%3D",
  thingsToDo: [
      "Visit Jagannath Temple",
      "Relax at Puri Beach",
      "See Konark Sun Temple",
      "Try authentic Odia thali",
      "Explore Chilika Lake"
  ]
},
{
  id: 18,
  name: "Kochi",
  state: "Kerala",
  image: "https://images.unsplash.com/photo-1602094395895-fb8070114e38?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8a29jaGl8ZW58MHwwfDB8fHwy",
  thingsToDo: [
      "Explore Fort Kochi and Chinese nets",
      "Visit Jewish Synagogue",
      "Watch Kathakali performance",
      "Try Kerala seafood cuisine",
      "Take a backwaters cruise"
  ]
}
  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      text: "India's diversity is unmatched. From the snow-capped Himalayas to the tropical beaches of Goa, every journey here is a new adventure.",
      author: "Priya Sharma, Travel Blogger"
    },
    {
      id: 2,
      text: "The cultural heritage and warm hospitality I experienced in Rajasthan left me speechless. India truly is incredible!",
      author: "Michael Johnson, Travel Photographer"
    },
    {
      id: 3,
      text: "Kerala's backwaters were the most serene experience of my life. Can't wait to explore more of India's hidden treasures.",
      author: "Aisha Jain, Solo Traveler"
    }
  ];

  // State for active tab and current testimonial
  const [activeTab, setActiveTab] = useState('All');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [savedDestinations, setSavedDestinations] = useState({});

  // Filter destinations based on active tab
  const filteredDestinations = destinations.filter(dest => {
    if (activeTab === 'All') return true;
    if (activeTab === 'North') return ['Delhi', 'Rajasthan', 'Uttar Pradesh'].includes(dest.state);
    if (activeTab === 'West') return ['Maharashtra', 'Gujarat'].includes(dest.state);
    if (activeTab === 'East') return ['West Bengal', 'Odisha'].includes(dest.state);
    if (activeTab === 'South') return ['Tamil Nadu', 'Kerala'].includes(dest.state);
    if (activeTab === 'Other') return ['Goa', 'Madhya Pradesh'].includes(dest.state);
    
return true;
  });

  // Tabs available
  const tabs = ['All', 'North', 'West','East','South','Other'];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Toggle save destination
  const toggleSaveDestination = (id) => {
    setSavedDestinations(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <Navbar2/>
      <div className="flex flex-col items-center justify-center my-2"></div>
      <section className="relative py-24 text-center text-white" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1654048698725-f6062eb1cad9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fGluZGlhbiUyMG5pZ2h0fGVufDB8MHwwfHx8Mg%3D%3D')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Discover India's Hidden Gems</h1>
          <p className="text-xl max-w-2xl mx-auto mb-8">
            Explore the diverse beauty of India's most breathtaking destinations across our incredible states
          </p>
          
          
        </div>
      </section>
      
      {/* Destinations Section */}
      <section id="destinations" className="container bg-gray-900 mx-auto px-4 py-16">
        <div className="text-center relative mb-12">
          <h2 className="text-3xl md:text-4xl bg-gray-300 font-bold text-blue-900 inline-block bg-gray-300 px-6 relative z-10 rounded-full ">
            Top Indian Destinations
          </h2>
          <div className="absolute top-1/2 left-0 w-full h-px bg-gray-300 z-0"></div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full transition-colors ${
                activeTab === tab 
                  ? 'bg-white text-blue-900 font-semibold shadow-md'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((destination, index) => (
            <div key={destination.id} className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={destination.image} 
                  alt={destination.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-orange-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-md">
                  {index + 1}
                </div>
              </div>
              
              <div className="p-6 flex flex-col h-full">
                <h3 className="text-2xl font-semibold text-blue-900 mb-2">{destination.name}</h3>
                <div className="flex items-center text-gray-600 mb-4">
                  <FaMapMarkerAlt className="text-orange-500 mr-2" />
                  <span>{destination.state}</span>
                </div>
                
                <div className="mb-4 flex-grow">
                  <h4 className="font-medium text-gray-800 flex items-center mb-2">
                    <FaList className="text-green-600 mr-2" />
                    Things to Do
                  </h4>
                  <ul className="space-y-1 pl-5">
                    {destination.thingsToDo.map((item, idx) => (
                      <li key={idx} className="relative before:content-['•'] before:absolute before:-left-4 before:text-orange-500 before:text-lg before:leading-none">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex justify-between mt-auto">
                  <button className="bg-blue-900 text-white px-4 py-2 rounded-full flex-grow mr-2 flex items-center justify-center transition-colors hover:bg-blue-800">
                    <FaEye className="mr-2" />
                    View Details
                  </button>
                  <button 
                    onClick={() => toggleSaveDestination(destination.id)}
                    className="w-12 h-12 flex items-center justify-center border border-blue-900 rounded-full transition-colors hover:bg-gray-100"
                    aria-label={savedDestinations[destination.id] ? "Unsave destination" : "Save destination"}
                  >
                    {savedDestinations[destination.id] ? (
                      <FaBookmark className="text-orange-500 text-xl" />
                    ) : (
                      <FaRegBookmark className="text-blue-900 text-xl" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="bg-blue-900 text-white py-16 my-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center px-4">
              <blockquote className="text-xl italic mb-8">
                "{testimonials[currentTestimonial].text}"
              </blockquote>
              <p className="font-bold text-lg">- {testimonials[currentTestimonial].author}</p>
            </div>
            
            <div className="flex justify-center mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`w-3 h-3 rounded-full mx-1 transition-colors ${idx === currentTestimonial ? 'bg-white' : 'bg-gray-400'}`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="bg-yellow-400 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl text-blue-800 font-bold mb-4">Get Travel Inspiration</h3>
          <p className="max-w-2xl text-gray-600 mx-auto mb-8">
            Subscribe to our newsletter for monthly updates on India's best destinations, travel tips, and exclusive offers.
          </p>
          
          <form className="max-w-md mx-auto flex">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-4 py-3 rounded-l focus:outline-none text-gray-800"
              required
            />
            <button 
              type="submit" 
              className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-r transition-colors flex items-center"
            >
              <FaPaperPlane className="mr-2" /> Subscribe
            </button>
          </form>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="text-lg font-semibold mb-4 text-orange-500">Explore India</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">States & Union Territories</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Cultural Heritage</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Wildlife Sanctuaries</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Hill Stations</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Pilgrimage Sites</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-orange-500">Travel Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Travel Guides</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Best Time to Visit</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Transportation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Visa Information</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Safety Tips</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-orange-500">About Us</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Our Story</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Team</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Press</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-orange-500">Connect With Us</h4>
              <div className="flex space-x-4 mb-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-700 hover:bg-blue-600 flex items-center justify-center transition-colors">
                  <FaFacebook />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-700 hover:bg-blue-400 flex items-center justify-center transition-colors">
                  <FaTwitter />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-700 hover:bg-pink-600 flex items-center justify-center transition-colors">
                  <FaInstagram />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-700 hover:bg-red-600 flex items-center justify-center transition-colors">
                  <FaYoutube />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-700 hover:bg-red-500 flex items-center justify-center transition-colors">
                  <FaPinterest />
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 text-center text-gray-500">
            &copy; {new Date().getFullYear()} Incredible India. All rights reserved. | 
            Designed with <FaHeart className="inline text-red-500 mx-1" /> for India
          </div>
        </div>
      </footer>
    </div>
  );
};

export default IndianTravelGuide;
