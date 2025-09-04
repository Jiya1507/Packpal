import { useState, useEffect } from 'react';
import Navbar2 from './Navigation';


const IndianStatesGallery = () => {
  // Indian states data with vibrant colors
  const [states, setStates] = useState([
    {
      id: 1,
      name: 'Kerala',
      image: 'https://images.unsplash.com/photo-1665849867282-37a9cb071d86?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGtlcmVsYXxlbnwwfHwwfHx8Mg%3D%3D',
      category: 'backwaters',
      color: 'from-emerald-500 to-teal-600',
      icon: '🌴',
      funFact: 'Known as "God\'s Own Country" with tranquil backwaters'
    },
    {
      id: 2,
      name: 'Rajasthan',
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFqYXN0aGFufGVufDB8fDB8fHwy',
      category: 'desert',
      color: 'from-amber-500 to-orange-600',
      icon: '🏰',
      funFact: 'Land of majestic forts and golden deserts'
    },
    {
      id: 3,
      name: 'Goa',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3',
      category: 'beach',
      color: 'from-blue-400 to-indigo-600',
      icon: '🏖️',
      funFact: 'Famous for its beaches, nightlife and Portuguese heritage'
    },
    {
      id: 4,
      name: 'Himachal Pradesh',
      image: 'https://images.unsplash.com/photo-1692719058797-2954b100c8fe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGltYWNoYWx8ZW58MHx8MHx8fDI%3D',
      category: 'mountains',
      color: 'from-blue-300 to-blue-800',
      icon: '⛰️',
      funFact: 'Home to the stunning Himalayas and hill stations'
    },
    {
      id: 5,
      name: 'Tamil Nadu',
      image: 'https://images.unsplash.com/photo-1645617936809-dd8f99e37ce1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGFtaWwlMjBuYWR1fGVufDB8fDB8fHwy',
      category: 'heritage',
      color: 'from-purple-500 to-pink-600',
      icon: '🛕',
      funFact: 'Rich in Dravidian culture and magnificent temples'
    },
    {
      id: 6,
      name: 'Punjab',
      image: 'https://images.unsplash.com/photo-1588096344356-9b497caeeb64?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHVuamFifGVufDB8fDB8fHwy',
      category: 'culture',
      color: 'from-yellow-400 to-orange-500',
      icon: '🌾',
      funFact: 'Land of the Golden Temple and bhangra dance'
    },
    {
      id: 7,
      name: 'West Bengal',
      image: 'https://images.unsplash.com/photo-1628068147106-6bf8c5fa792a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHdlc3QlMjBiZW5nYWx8ZW58MHx8MHx8fDI%3D',
      category: 'diversity',
      color: 'from-red-400 to-rose-600',
      icon: '🎭',
      funFact: 'Home to the Sundarbans and Durga Puja festival'
    },
    {
      id: 8,
      name: 'Uttarakhand',
      image: 'https://images.unsplash.com/photo-1547452377-a7215f34c6a7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHV0dGFyYWtoYW5kfGVufDB8fDB8fHwy',
      category: 'spiritual',
      color: 'from-green-400 to-emerald-700',
      icon: '🕉️',
      funFact: 'Gateway to the Char Dham pilgrimage sites'
    },
    {
      id: 9,
      name: 'Gujarat',
      image: 'https://images.unsplash.com/photo-1581836850314-3b668c2aa540?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGd1amFyYXR8ZW58MHx8MHx8fDI%3D',
      category: 'heritage',
      color: 'from-yellow-400 to-orange-500',
      icon: '🦁',
      funFact: 'Home to Asiatic lions in Gir and the white desert of Kutch'
    },
    {
      id: 10,
      name: 'Maharashtra',
      image: 'https://images.unsplash.com/photo-1575310452551-5af1ad4a6dd5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWFoYXJhc2h0cmF8ZW58MHx8MHx8fDI%3D',
      category: 'diversity',
      color: 'from-blue-400 to-purple-600',
      icon: '🏙️',
      funFact: 'Land of Bollywood, Ajanta-Ellora caves, and delicious vada pav'
    },
    {
      id: 11,
      name: 'Madhya Pradesh',
      image: 'https://images.unsplash.com/photo-1699988194923-50f944f92d9a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1hZGh5YSUyMHByYWRlc2h8ZW58MHx8MHx8fDI%3D',
      category: 'wildlife',
      color: 'from-green-500 to-emerald-700',
      icon: '🐅',
      funFact: 'The "Heart of India" with 12% of the country\'s tiger population'
    },
    {
      id: 12,
      name: 'Jammu & Kashmir',
      image: 'https://media.istockphoto.com/id/1323846766/photo/a-beautiful-view-of-dal-lake-in-winter-srinagar-kashmir-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=66SpftUPpEa6YmhgcV_yJAIKEgGaLpYk43y8yc3v-OI=',
      category: 'mountains',
      color: 'from-blue-300 to-indigo-700',
      icon: '❄️',
      funFact: 'Paradise on Earth with Dal Lake and the highest railway bridge in the world'
    }
  ]);

  const [activeCategory, setActiveCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedState, setSelectedState] = useState(null);

  // Filter states based on active category
  const filteredStates = activeCategory === 'all' 
    ? states 
    : states.filter(state => state.category === activeCategory);

  // Simulate loading with fun emoji animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Vibrant color palette for categories
  const categoryColors = {
    all: 'bg-gradient-to-r from-fuchsia-500 to-purple-600',
    backwaters: 'bg-gradient-to-r from-emerald-400 to-teal-500',
    desert: 'bg-gradient-to-r from-amber-400 to-orange-500',
    beach: 'bg-gradient-to-r from-blue-400 to-cyan-500',
    mountains: 'bg-gradient-to-r from-blue-300 to-indigo-500',
    heritage: 'bg-gradient-to-r from-purple-400 to-fuchsia-500',
    culture: 'bg-gradient-to-r from-yellow-400 to-amber-500',
    diversity: 'bg-gradient-to-r from-rose-400 to-red-500',
    spiritual: 'bg-gradient-to-r from-green-400 to-emerald-600',
  };

  return (
    <>
    <Navbar2/>
    <div className="flex flex-col items-center justify-center my-2"></div>
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Animated Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-400 mb-4 animate-bounce">
            Incredible <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-pink-500">India</span>
          </h1>
          <p className="text-xl text-gray-900 max-w-2xl mx-auto">
            Explore the vibrant colors and rich diversity of India's beautiful states
          </p>
        </div>

        {/* Colorful Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 overflow-x-auto py-2 px-1">
          {['all', 'backwaters', 'desert', 'beach', 'mountains', 'heritage', 'culture', 'diversity', 'spiritual'].map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-3 rounded-full text-sm font-bold text-white shadow-lg transition-all duration-300 hover:scale-110 ${
                categoryColors[category]
              } ${activeCategory === category ? 'ring-4 ring-white ring-opacity-50 scale-110' : ''}`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Interactive Gallery Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <div 
                key={index}
                className="bg-white/80 rounded-2xl shadow-xl overflow-hidden h-64 animate-pulse flex items-center justify-center"
              >
                <span className="text-4xl animate-pulse">
                  {['🌴', '🏰', '🏖️', '⛰️', '🛕', '🌾', '🎭', '🕉️'][index % 8]}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredStates.map((state, index) => (
              <div
                key={state.id}
                className={`relative rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer ${
                  hoveredCard === state.id ? 'transform scale-105 z-10 shadow-lg' : ''
                }`}
                style={{
                  height: '300px',
                  animation: `cardEntrance ${index * 0.1 + 0.3}s ease-out both`
                }}
                onMouseEnter={() => setHoveredCard(state.id)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => setSelectedState(state)}
              >
                {/* State Image with Gradient Overlay */}
                <div className="absolute inset-0">
                  <img
                    src={state.image}
                    alt={state.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out"
                    style={{
                      transform: hoveredCard === state.id ? 'scale(1.1)' : 'scale(1)'
                    }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${state.color} opacity-80`}></div>
                </div>

                {/* State Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transition-all duration-500 ease-in-out"
                  style={{
                    transform: hoveredCard === state.id ? 'translateY(0)' : 'translateY(30px)'
                  }}
                >
                  <div className="flex items-center mb-2">
                    <span className="text-4xl mr-3">{state.icon}</span>
                    <h3 className="text-2xl font-bold drop-shadow-md">{state.name}</h3>
                  </div>
                  <p className="text-sm font-medium opacity-90 mb-3 drop-shadow-md">
                    {state.funFact}
                  </p>
                  <div className="w-full bg-white/30 h-1 rounded-full mb-2 overflow-hidden">
                    <div 
                      className="h-full bg-white rounded-full transition-all duration-1000"
                      style={{
                        width: hoveredCard === state.id ? '100%' : '0%'
                      }}
                    ></div>
                  </div>
                </div>

                {/* Floating Emoji */}
                <div className="absolute top-4 right-4 text-5xl transition-all duration-500"
                  style={{
                    transform: hoveredCard === state.id ? 
                      'rotate(15deg) scale(1.2)' : 'rotate(0deg) scale(1)',
                    filter: hoveredCard === state.id ? 'drop-shadow(0 0 8px rgba(255,255,255,0.8))' : 'none'
                  }}
                >
                  {state.icon}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* State Details Modal */}
        {selectedState && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fadeIn">
            <div className={`relative max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br ${selectedState.color}`}>
              <button 
                onClick={() => setSelectedState(null)}
                className="absolute top-4 right-4 bg-white/20 text-white rounded-full p-2 z-10 hover:bg-white/30 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-1/2 h-64 md:h-auto">
                  <img 
                    src={selectedState.image} 
                    alt={selectedState.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="w-full md:w-1/2 p-6 text-white">
                  <div className="flex items-center mb-4">
                    <span className="text-5xl mr-4">{selectedState.icon}</span>
                    <h2 className="text-3xl font-bold">{selectedState.name}</h2>
                  </div>
                  
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4">
                    <p className="font-medium">{selectedState.funFact}</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span>Category: {selectedState.category}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      <span>Best time to visit: November - March</span>
                    </div>
                    
                    <div className="flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                      </svg>
                      <span>Famous for: Local cuisine and handicrafts</span>
                    </div>
                  </div>
                  
                  <button className="mt-6 w-full bg-white/30 hover:bg-white/40 text-white font-bold py-3 px-4 rounded-xl transition-colors duration-300">
                    Plan Your Trip to {selectedState.name}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Global CSS for animations */}
      <style jsx global>{`
        @keyframes cardEntrance {
          from {
            opacity: 0;
            transform: translateY(50px) rotate(5deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotate(0deg);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .animate-bounce {
          animation: bounce 2s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
    </>
  );
};

export default IndianStatesGallery;