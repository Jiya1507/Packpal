import React, { useState } from 'react';
import Navbar2 from './Navigation';


const destinationsData = {
  Manali: {
    name: "Himachal Pradesh",
    description: "A beautiful hill station in the Himalayas known for its scenic beauty and adventure sports.",
    itinerary: [
      {
        day: 1,
        places: [
          {
            name: "Hadimba Temple",
            type: "Temple",
            description: "Ancient cave temple dedicated to Hidimba Devi",
            image: "https://images.unsplash.com/photo-1655470062377-ef3f5161960a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          },
          {
            name: "Solang Valley",
            type: "Adventure",
            description: "Popular for paragliding, zorbing and skiing",
            image: "https://images.unsplash.com/photo-1677820915325-d8ce3184c2a4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHNvbGFuZyUyMHZhbGx5fGVufDB8fDB8fHww"
          }
        ]
      },
      {
        day: 2,
        places: [
          {
            name: "Old Manali",
            type: "Shopping & Food",
            description: "Famous for its cafes and hippie culture",
            image: "https://images.unsplash.com/photo-1676712753566-8d6c2ff42b9d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fG9sZCUyMG1hbmFsaXxlbnwwfHwwfHx8MA%3D%3D"
          },
          {
            name: "Vashisht Hot Springs",
            type: "Nature",
            description: "Natural hot water springs with medicinal properties",
            image: "https://images.unsplash.com/photo-1706189766657-9e0cce5f93ba?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fGhvdCUyMHNwcmluZyUyMGluJTIwbW91bnRhdW58ZW58MHx8MHx8fDA%3D"
          }
        ]
      },
      {
        day: 3,
        places: [
          {
            name: "Rohtang Pass",
            type: "Mountain Pass",
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80"
          },
          {
            name: "Jogini Falls",
            type: "Waterfall",
            image: "https://plus.unsplash.com/premium_photo-1669750819140-c3ea74b3dcec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG1vdW50YWluJTIwJTIwd2F0ZXJmYWxsfGVufDB8fDB8fHww"
          }
        ]
      }
    ],
    hotels: [
      {
        name: "Zostel Manali",
        price: "₹600-₹1200/night",
        rating: "4.5/5",
        features: ["Free WiFi", "Common Lounge", "Mountain Views"],
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=200&q=80"
      },
      {
        name: "Hotel Sunshine",
        price: "₹800-₹1500/night",
        rating: "4.2/5",
        features: ["Restaurant", "Room Service", "Garden"],
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=200&q=80"
      }
    ],
    restaurants: [
      {
        name: "Dylan's Toasted & Roasted",
        cuisine: "Café, Italian",
        cost: "₹200-₹500",
        speciality: "Wood-fired pizzas and coffee",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=200&q=80"
      },
      {
        name: "People Art Café",
        cuisine: "Indian, Continental",
        cost: "₹150-₹400",
        speciality: "Live music and art exhibitions",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=200&q=80"
      }
    ]
  },
  Gujarat: {
    name: "Gujarat",
    description: "A vibrant state with rich cultural heritage, beaches, and wildlife sanctuaries.",
    itinerary: [
      {
        day: 1,
        places: [
          {
            name: "Sabarmati Ashram",
            type: "Historical",
            description: "Mahatma Gandhi's residence during India's freedom struggle",
            image: "https://images.unsplash.com/photo-1700843898959-c8f4b4250a6c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c2FiYXJtYXRpJTIwYXNocmFtfGVufDB8fDB8fHww"
          },
          {
            name: "Kankaria Lake",
            type: "Nature",
            description: "Second largest lake in Ahmedabad with recreational activities",
            image: "https://media.istockphoto.com/id/1447853749/photo/architectural-kankaria-step-vav-with-intricate-carvings-in-stone-and-columns-in-kankaria-lake.webp?a=1&b=1&s=612x612&w=0&k=20&c=t8TsOty6dJpX5g7pPDAIpcy1PlpZSxCEiajBFL0-Lzk="
          }
        ]
      },
      {
        day: 2,
        places: [
          {
            name: "Rani Ki Vav",
            type: "Historical",
            image: "https://images.unsplash.com/photo-1593844311291-2ec0164643c8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmFuaSUyMGtpJTIwdmF2fGVufDB8fDB8fHww"
          },
          {
            name: "Gir National Park",
            type: "Wildlife",
            image: "https://media.istockphoto.com/id/84873042/photo/lion-cub.webp?a=1&b=1&s=612x612&w=0&k=20&c=zhrZh0gZQ5NKKIgTVtx_gEIL4SUen7SWG69pqiJBV7o="
          }
        ]
      },
      {
        day: 3,
        places: [
          {
            name: "Dwarka",
            type: "Pilgrimage",
            image: "https://images.unsplash.com/photo-1711547979445-a72c87dfd004?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZHdhcmthfGVufDB8fDB8fHww"
          },
          {
            name: "Somnath Temple",
            type: "Pilgrimage",
            image: "https://images.unsplash.com/photo-1735192683815-d8918aad53dc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c29tbmF0aHxlbnwwfHwwfHx8MA%3D%3D"
          }
        ]
      }
    ],
    hotels: [
      {
        name: "Hotel Hilltop",
        price: "₹800-₹1500/night",
        rating: "4.0/5",
        features: ["Swimming Pool", "Spa", "Restaurant"],
        image: "https://images.unsplash.com/photo-1616045206032-3763ae2b1d27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzZ8fGluZGlhbiUyMGNhZmV8ZW58MHx8MHx8fDI%3D"
      },
      {
        name: "Hotel Royal",
        price: "₹600-₹1200/night",
        rating: "4.2/5",
        features: ["Swimming Pool", "Spa", "Restaurant"],
        image: "https://images.unsplash.com/photo-1576354302919-96748cb8299e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDZ8fGhvdGVsfGVufDB8fDB8fHww"
      }
    ],
    restaurants: [
      {
        name: "Agashiye",
        cuisine: "Gujarati Thali",
        cost: "₹300-₹600",
        speciality: "Authentic Gujarati vegetarian cuisine",
        image: "https://images.unsplash.com/photo-1671970922296-4b32b1ac7c94?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      },
      {
        name: "The Green House",
        cuisine: "Multi-Cuisine",
        cost: "₹200-₹500",
        speciality: "Live music and art exhibitions",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80"
      }
    ]
  },
  ArunachalPradesh: {
    name: "Arunachal Pradesh",
    description: "Land of Dawn-lit Mountains.Breathtaking landscape,diverse nature .",
    itinerary: [
      {
        day: 1,
        places: [
          {
            name: "Tawang Monastery",
            type: "Cultural",
            image: "https://images.unsplash.com/photo-1740198828147-66a3846fdfe4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dGF3YW4lMjBtb25lc3RyeXxlbnwwfHwwfHx8Mg%3D%3D"
          },
          {
            name: "Sela Pass",
            type: "Nature",
            image: "https://images.unsplash.com/photo-1626761627604-f27d98885f4b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2VsYSUyMHBhc3N8ZW58MHx8MHx8fDI%3D"
          }
        ]
      },
      {
        day: 2,
        places: [
          {
            name: "Bum La Pass",
            type: "Adventure",
            image: "https://images.unsplash.com/photo-1595048697921-c477b0a1c0a7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YnVtJTIwbGElMjBwYXNzfGVufDB8fDB8fHwy"
          },
          {
            name: "Nuranang Falls",
            type: "Waterfall",
            image: "https://images.unsplash.com/photo-1652395773719-ecd280ee0720?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d2F0ZXIlMjBmYWxsJTIwd2l0aCUyMHJhaW5ib3d8ZW58MHx8MHx8fDI%3D"
          }
        ]
      },
      {
        day: 3,
        places: [
          {
            name: "Dirang",
            type: "Nature",
            image: "https://media.istockphoto.com/id/187478508/photo/dirang-town-kameng-river-moutains-in-western-arunachal-pradesh-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=obw-mXf8KHG3OshAnO3K8jIWRD9ruKhFQKsXzGyp_9I="
          },
          {
            name: "Sangti Valley",
            type: "Scenic",
            image: "https://images.unsplash.com/photo-1607844007449-752787bbd266?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2FuZ3RpJTIwdmFsbGV5fGVufDB8fDB8fHwy"
          }
        ]
      }
    ],
    hotels: [
      {
        name: "Hotel Tawang",
        price: "₹1000-₹2000/night",
        rating: "4.5/5",
        features: ["Swimming Pool", "Spa", "Restaurant"],
        image: "https://images.unsplash.com/photo-1576354302919-96748cb8299e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDZ8fGhvdGVsfGVufDB8fDB8fHww"
      },
      {
        name: "Dirang River Resort",
        price: "₹800-₹1500/night",
        rating: "4.0/5",
        features: ["Swimming Pool", "Spa", "Restaurant"],
        image: "https://images.unsplash.com/photo-1576354302919-96748cb8299e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDZ8fGhvdGVsfGVufDB8fDB8fHww"
      }
    ],
    restaurants: [
      {
        name: "The Himalayan Café",
        cuisine: "Local Cuisine",
        cost: "₹200-₹500",
        speciality: "Live music and art exhibitions",
        image: "https://images.unsplash.com/photo-1511081692775-05d0f180a065?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2FmZXxlbnwwfHwwfHx8Mg%3D%3D"
      },
      {
        name: "Tawang Kitchen",
        cuisine: "Tibetan",
        cost: "₹150-₹400",
        speciality: "Live music and art exhibitions",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80"
      }
    ]
  },
  Goa: {
    name: "Goa",
    description: "A vibrant nightlife with rich cultural heritage, beaches, and unique cuisine.",
    itinerary: [
      {
        day: 1,
        places: [
          {
            name: "Baga Beach",
            type: "Beach",
            image: "https://images.unsplash.com/photo-1593620529462-619501b0f7f1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmFnYSUyMGJlYWNofGVufDB8fDB8fHwy"
          },
          {
            name: "Anjuna Flea Market",
            type: "Shopping",
            image: "https://images.unsplash.com/photo-1623503664086-475867ec20b3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmxlYSUyMG1hcmtldHxlbnwwfHwwfHx8Mg%3D%3D"
          }
        ]
      },
      {
        day: 2,
        places: [
          {
            name: "Fort Aguada",
            type: "Historical",
            image: "https://media.istockphoto.com/id/683427868/photo/portuguese-fort-aguada-goa-candolim-india-ancient-fort-and-lighthouse-built-in-the-17th-century.webp?a=1&b=1&s=612x612&w=0&k=20&c=NI0oEP6Jkh5S1VdEZBvdU4soRSQTbav1893OkqTm2tQ="
          },
          {
            name: "Dudhsagar Waterfalls",
            type: "Nature",
            image: "https://media.istockphoto.com/id/1200790835/photo/the-huge-waterfall-dudhsagar-and-the-railway-bridge-passing-through-it-karnataka-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=SoiwbE1TaIaDtp0R9WBkZOXSWGdPgS_Ze1B_hUzZKew="
          }
        ]
      },
      {
        day: 3,
        places: [
          {
            name: "Palolem Beach",
            type: "Beach",
            image: "https://media.istockphoto.com/id/482535663/photo/goa-palolem-beach-from-above.webp?a=1&b=1&s=612x612&w=0&k=20&c=dUlY2ZiUrKq2LPcNqexFWNve_YH2aMjpkXiX5_J7ZwE="
          },
          {
            name: "Basilica of Bom Jesus",
            type: "Historical",
            image: "https://media.istockphoto.com/id/826131948/photo/san-thome-basilica.webp?a=1&b=1&s=612x612&w=0&k=20&c=efAveo9uimUsX1zHueuPawBTOnfG3q0FPIZKwuD7ZWg="
          }
        ]
      }
    ],
    hotels: [
      {
        name: "Hotel La Calypso",
        price: "₹1500-₹3000/night",
        rating: "4.5/5",
        features: ["Swimming Pool", "Spa", "Restaurant"],
        image: "https://images.unsplash.com/photo-1455587734955-081b22074882?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90ZWx8ZW58MHx8MHx8fDI%3D"
      },
      {
        name: "Taj Exotica",
        price: "₹3000-₹6000/night",
        rating: "4.8/5",
        features: ["Swimming Pool", "Spa", "Restaurant"],
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGhvdGVsfGVufDB8fDB8fHwy"
      }
    ],
    restaurants: [
      {
        name: "Gunpowder",
        cuisine: "Indian",
        cost: "₹300-₹600",
        speciality: "Live music and art exhibitions",
        image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fGNhZmV8ZW58MHx8MHx8fDI%3D"
      },
      {
        name: "Fisherman's Wharf",
        cuisine: "Seafood",
        cost: "₹400-₹800",
        speciality: "Live music and art exhibitions",
        image: "https://images.unsplash.com/photo-1448043552756-e747b7a2b2b8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2VhZm9vZHxlbnwwfHwwfHx8Mg%3D%3D"
      }
    ]
  },
  Delhi: { 
    name: "Delhi",
    description: "Rich history,vibrant culture,diverse cuisine, and iconic landmark.",
    itinerary: [
      {
        day: 1,
        places: [
          {
            name: "India Gate",
            type: "Monument",
            image: "https://images.unsplash.com/photo-1705582831714-eb7025316f12?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fGluZGlhJTIwZ2F0ZXxlbnwwfHwwfHx8Mg%3D%3D"
          },
          {
            name: "Qutub Minar",
            type: "Historical",
            image: "https://images.unsplash.com/photo-1681708405327-5ad7c550f6ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cXV0dWIlMjBtaW5hcnxlbnwwfHwwfHx8Mg%3D%3D"
          }
        ]
      },
      {
        day: 2,
        places: [
          {
            name: "Red Fort",
            type: "Historical",
            image: "https://images.unsplash.com/photo-1705861144426-2c6d65475983?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHJlZCUyMGZvcnR8ZW58MHx8MHx8fDI%3D"
          },
          {
            name: "Humayun's Tomb",
            type: "historical",
            image: "https://media.istockphoto.com/id/489343716/photo/humayuns-tomb-delhi-india-cngltrv1109.webp?a=1&b=1&s=612x612&w=0&k=20&c=kxqj1fYAtD2wybgeV7p-yk98IlIZoqt1ar9ykVi3CB8="
          }
        ]
      },
      {
        day: 3,
        places: [
          {
            name: "Akshardham",
            type: "cultural",
            image: "https://media.istockphoto.com/id/675499122/photo/akshardham-temple-new-delhi-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=YuVm-_9kI9oBg4lXTNtH-XrmwVTetlKVpBHuJm39-rE="
          },
          {
            name: "Connaught Place",
            type: "Shopping",
            image: "https://media.istockphoto.com/id/486807770/photo/connaught-place-new-delhi-india-cngltrv1109.webp?a=1&b=1&s=612x612&w=0&k=20&c=stDKQ243AGCB62D9Dpa7dtIro3VfmFPX_RWyj5zS1fU="
          }
        ]
      }
    ],
    hotels: [
      {
        name: "Hotel The Royal Plaza",
        price: "₹3000-₹5000/night",
        rating: "4.5/5",
        features: ["Swimming Pool", "Spa", "Restaurant"],
        image: "https://images.unsplash.com/photo-1518873247959-ccfbaecd34d9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGhvdGVsJTIwYnVpbGRpbmd8ZW58MHx8MHx8fDI%3D"
      },
      {
        name: "Hotel Taj Palace",
        price: "₹5000-₹8000/night",
        rating: "4.7/5",
        features: ["Swimming Pool", "Spa", "Restaurant"],
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG90ZWx8ZW58MHx8MHx8fDI%3D"
      }
    ],
    restaurants: [
      {
        name: "Bukhara",
        cuisine: "North Indian",
        cost: "₹1000-₹2000",
        speciality: "Live music and art exhibitions",
        image: "https://images.unsplash.com/photo-1536305030588-45dc07a2a372?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5kaWFuJTIwcmVzdGF1cmFudHxlbnwwfHwwfHx8Mg%3D%3D"
      },
      {
        name: "Chandni Chowk",
        cuisine: "Street Food",
        cost: "₹100-₹300",
        speciality: "Typical street food",
        image: "https://images.unsplash.com/photo-1662101875545-0b0cb8b7795b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2hhbmRuaSUyMGNob3drfGVufDB8fDB8fHwy"
      }
    ]
  },
  MadhyaPradesh: {
    name: "Madhya Pradesh",
    description: "A rich cultural heritage,historical monuments, and diverse wildlife.",
    itinerary: [
      {
        day: 1,
        places: [
          {
            name: "Khajuraho Temples",
            type: "Historical",
            image: "https://images.unsplash.com/photo-1671375159250-8f81a29e54e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a2hhanVyYWhvJTIwdGVtcGxlfGVufDB8fDB8fHwy"
          },
          {
            name: "Pachmarhi",
            type: "Nature",
            image: "https://images.unsplash.com/photo-1731741788452-0ae678320194?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBhY2htYXJoaXxlbnwwfHwwfHx8Mg%3D%3D"
          }
        ]
      },
      {
        day: 2,
        places: [
          {
            name: "Sanchi Stupa",
            type: "Historical",
            image: "https://media.istockphoto.com/id/1343698809/photo/sanchi-is-a-buddhist-complex-famous-for-its-great-stupa-on-a-hilltop-at-sanchi-town-in-raisen.webp?a=1&b=1&s=612x612&w=0&k=20&c=2ZWsghtFIYfwQ4Q9-DN-pdOPbO0ZfzEmitY5QsTzLak="
          },
          {
            name: "Bandhavgarh National Park",
            type: "Wildlife",
            image: "https://media.istockphoto.com/id/1156897410/photo/showstopper-a-wild-male-bengal-tiger-sitting-on-road-and-in-background-safari-vehicles.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZfP3FyY2_0otWATUj0cVOnTVbkxkFVK2leVdEHO3ES8="
          }
        ]
      },
      {
        day: 3,
        places: [
          {
            name: "Orchha Fort",
            type: "Historical",
            image: "https://media.istockphoto.com/id/518208812/photo/incredible-orccha.webp?a=1&b=1&s=612x612&w=0&k=20&c=f-kxWsYZVTFy2ivNG-L_hhVUA_NBEwKCZK0ak_QJb4w="
          },
          {
            name: "Kanha National Park",
            type: "Wildlife",
            image: "https://images.unsplash.com/photo-1506327294624-f393fb34e844?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8a2FuaGElMjBwYXJrfGVufDB8fDB8fHwy"
          }
        ]
      }
    ],
    hotels: [
      {
        name: "Hotel Chandela",
        price: "₹2000-₹4000/night",
        rating: "4.5/5",
        features: ["Swimming Pool", "Spa", "Restaurant"],
        image: "https://images.unsplash.com/photo-1695124566076-9e510f268acf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5kaWFuJTIwaG90ZWx8ZW58MHx8MHx8fDI%3D"
      },
      {
        name: "MPT Jungle Resort",
        price: "₹1500-₹3000/night",
        rating: "4.0/5",
        features: ["Swimming Pool", "Spa", "Restaurant"],
        image: "https://images.unsplash.com/photo-1630823070635-5fe15b1a7c14?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8anVuZ2xlJTIwcmVzb3J0fGVufDB8fDB8fHwy"
      }
    ],
    restaurants: [
      {
        name: "Chatori Gali",
        cuisine: "Street Food",
        cost: "₹100 - ₹300",
        speciality: "Live music and art exhibitions",
        image: "https://images.unsplash.com/photo-1683141011064-5946349fb371?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fGluZGlhbiUyMHN0cmVldCUyMGZvb2R8ZW58MHx8MHx8fDI%3D"
      },
      {
        name: "The Spice Route",
        cuisine: "Indian",
        cost: "₹500-₹1000",
        speciality: "Live music and art exhibitions",
        image: "https://images.unsplash.com/photo-1669043962012-a5b8496cd664?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fGluZGlhbiUyMGNhZmV8ZW58MHx8MHx8fDI%3D"
      }
    ]
  }
};

const DestinationCard = ({ destination }) => {
  const { name, description, itinerary, hotels, restaurants } = destinationsData[destination];
  const [activeTab, setActiveTab] = useState('itinerary');
  const [expandedDay, setExpandedDay] = useState(null);

  const toggleDay = (day) => {
    setExpandedDay(expandedDay === day ? null : day);
  };

  return (
   
    <div className="max-w-md rounded-lg overflow-hidden shadow-lg m-4 bg-yellow-200 transition-all duration-300 hover:shadow-xl">
      <div className="relative">
        <img 
          className="w-full h-48 object-cover" 
          src={itinerary[0].places[0].image} 
          alt={name}
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
          <h2 className="text-2xl font-bold text-white">{name}</h2>
          <p className="text-white text-opacity-90">{description}</p>
        </div>
      </div>

      <div className="p-4">
        <div className="flex border-b">
          <button
            className={`py-2 px-4 font-medium ${activeTab === 'itinerary' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
            onClick={() => setActiveTab('itinerary')}
          >
            Itinerary
          </button>
          <button
            className={`py-2 px-4 font-medium ${activeTab === 'hotels' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
            onClick={() => setActiveTab('hotels')}
          >
            Hotels
          </button>
          <button
            className={`py-2 px-4 font-medium ${activeTab === 'restaurants' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
            onClick={() => setActiveTab('restaurants')}
          >
            Restaurants
          </button>
        </div>

        <div className="mt-4">
          {activeTab === 'itinerary' && (
            <div className="space-y-4">
              {itinerary.map(({ day, places }) => (
                <div key={day} className="border rounded-lg overflow-hidden">
                  <button
                    className="w-full flex justify-between items-center p-3 bg-gray-50 hover:bg-gray-100"
                    onClick={() => toggleDay(day)}
                  >
                    <h3 className="font-semibold">Day {day}</h3>
                    <svg
                      className={`w-5 h-5 transform transition-transform ${expandedDay === day ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {expandedDay === day && (
                    <div className="p-3 space-y-3">
                      {places.map(place => (
                        <div key={place.name} className="flex items-start space-x-3">
                          <img 
                            src={place.image} 
                            alt={place.name} 
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div>
                            <h4 className="font-medium">{place.name}</h4>
                            <p className="text-sm text-gray-600">{place.type}</p>
                            <p className="text-sm mt-1">{place.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'hotels' && (
            <div className="space-y-4">
              {hotels.map(hotel => (
                <div key={hotel.name} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <img 
                    src={hotel.image} 
                    alt={hotel.name} 
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-medium">{hotel.name}</h3>
                    <div className="flex items-center mt-1">
                      <span className="text-yellow-500">★</span>
                      <span className="ml-1 text-sm">{hotel.rating}</span>
                      <span className="mx-2 text-gray-400">•</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{hotel.price}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {hotel.features.map((feature, i) => (
                        <span key={i} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'restaurants' && (
            <div className="space-y-4">
              {restaurants.map(restaurant => (
                <div key={restaurant.name} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <img 
                    src={restaurant.image} 
                    alt={restaurant.name} 
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-medium">{restaurant.name}</h3>
                    <p className="text-sm text-gray-600">{restaurant.cuisine}</p>
                    <p className="text-sm mt-1">{restaurant.speciality}</p>
                    <p className="text-sm text-green-600 mt-1">{restaurant.cost}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
   
  );
};

const TravelApp = () => {
  return (
    <>
    <Navbar2/>
    <div className="flex flex-col items-center justify-center my-3"></div>
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl text-yellow-400 font-bold text-center mb-8">India Travel Itineraries</h1>
        <p className="text-center text-white max-w-2xl mx-auto mb-8">
          Discover the best travel plans for popular destinations in India. 
          Explore itineraries, hotels, and restaurants for your perfect trip.
        </p>
        
        <div className="flex flex-wrap justify-center">
          {Object.keys(destinationsData).map(destination => (
            <DestinationCard key={destination} destination={destination} />
          ))}
        </div>
      </div>
    </div>
    </>
  );
};

export default TravelApp;