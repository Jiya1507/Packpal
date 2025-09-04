import React from 'react';
import Navbar from './Navbar';
import Chatbot from './Chatbot';
import FeaturesSection from './FeaturesSection'; // Import your FeaturesSection component
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css'; 
import { useAuth } from '../context/AuthContext';

const destinations = [
  { name: 'Himalaya', country: 'India', img: 'https://images.unsplash.com/photo-1741986947217-d1a0ecc39149?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8' },
  { name: 'Hyderabad', country: 'India', img: 'https://images.unsplash.com/photo-1589820745312-e04227bf8843?w=600&auto=format&fit=crop&q=60' },
  { name: 'Goa', country: 'India', img: 'https://images.unsplash.com/photo-1580741186862-c5d0bf2aff33?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGdvYXxlbnwwfHwwfHx8MA%3D%3D' },
  { name: 'Gujarat', country: 'India', img: 'https://images.unsplash.com/photo-1617338727645-987dddeef332?w=600&auto=format&fit=crop&q=60' },
];

const trips = [
  { name: 'Lonavala, Maharashtra',  price:7000, img: 'https://images.unsplash.com/photo-1660966396559-d7ee3a094e3f?w=600&auto=format&fit=crop&q=60' },
  { name: 'Dumas Beach, Gujarat', price:10000, img: 'https://images.unsplash.com/photo-1561816544-21ecbffa09a3?w=600&auto=format&fit=crop&q=60' },
  { name: 'Solang Valley, Himachal Pradesh', price:8000, img: 'https://github.com/Github-Anjali/CODSOFT/blob/main/Landing%20page/trip-1.jpg?raw=true' },
];

const LandingPage = () => {
  const { user, logout } = useAuth();

  return (
    <div className="font-sans bg-gray-900 text-white">
      <Navbar/>
      <nav>
        {user ? (
          <div>
            <img
              src="https://via.placeholder.com/40" // Replace with profile icon
              alt="Profile"
              style={{ borderRadius: '50%' }}
            />
            <button onClick={logout}>Logout</button>
          </div>
        ) : (
          <div>
            <button onClick={() => window.location.href = '/login'}>Login</button>
            <button onClick={() => window.location.href = '/signup'}>Sign Up</button>
          </div>
        )}
      </nav>
   
      {/* Header Section */}
      <header className="relative bg-cover bg-center h-screen" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1570281126180-106b3f77fa20?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="flex flex-col justify-center items-center h-full text-center relative z-10">
          <h1 className="text-5xl font-bold">Let's Explore<br />Together <i className='bx bxs-plane-alt'></i></h1>
          <p className="mt-4 text-lg">Welcome to PackPal, Let’s explore the world together!</p>
          <a href="https://b3fa2a09-fc42-469a-9cc3-77c8c96b5714-00-2cjo8nprb6gqt.picard.replit.dev/trip-planner" className="bg-yellow-500 text-gray-800 px-6 py-2 rounded-full mt-4 transition hover:bg-yellow-600">Plan a trip</a>
          <div className="story flex items-center gap-8 cursor-pointer mt-4">
         
      <div className="video__image relative">
        <img 
          src="https://images.unsplash.com/photo-1609948543911-7f01ff385be5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fGluZGlhbiUyMHRyYXZlbHxlbnwwfDF8MHx8fDI%3D" 
          alt="story" 
          className="w-12 h-12 rounded-full shadow-lg border-3 border-white" 
        />
        <a href="https://youtu.be/p8mXAQ6cPxg?si=vEo5phEZl1Z-aP7S" className="absolute inset-0 flex justify-center items-center">
          <span className="absolute top-1/2 left-full transform -translate-y-1/2 -translate-x-1/2 bg-white rounded-full shadow-lg p-2">
          <i className="ri-play-fill"></i>
          </span>
        </a>
      </div>
      <span className="text-lg font-semibold text-gray-200">Watch our India</span>
    </div>
     </div>
      </header>
      <Chatbot/>

      {/* Destinations Section */}
      <section id="destinations" className="p-8">
        <h2 className="text-3xl font-bold text-center">Exploring Best Destinations</h2>
        <p className="text-center mt-2">Explore your suitable and dream places around the world. Here you can find your right destination.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {destinations.map((destination, index) => (
            <div key={index} className="border rounded-lg overflow-hidden transition transform hover:scale-105 hover:shadow-lg">
              <img src={destination.img} alt={destination.name} className="w-full h-48 object-cover transition duration-300" />
              <div className="p-4">
                <p className="font-bold text-lg">{destination.name}</p>
                <p className="text-gray-300">{destination.country}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trips Section */}
      <section id="trips" className="p-8 bg-gray-800">
        <h2 className="text-3xl font-bold text-center">Best Trip Packages</h2>
        <p className="text-center mt-2">Explore your suitable and dream places around the world. Here you can find your right destination.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {trips.map((trip, index) => (
            <div key={index} className="border rounded-lg overflow-hidden transition transform hover:scale-105 hover:shadow-lg">
              <img src={trip.img} alt={trip.name} className="w-full h-48 object-cover transition duration-300" />
              <div className="p-4">
                <p className="font-bold text-lg">{trip.name}</p>
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="font-bold ">From Rs : {trip.price}</span>
                    <div className="mx-7"></div>
                    <a
                       href="/itinerary"
                       className="bg-yellow-500 text-gray-800 px-4 py-1 rounded ml-10 transition hover:bg-yellow-600"
                      >
                      Plan Now
                  </a>
                 </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      
      </section>
      <FeaturesSection/>

      {/* Gallery Section */}
      <section id="gallery" className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold">Our Trip Gallery That Will Inspire You</h2>
            <p className="mt-2">Explore your suitable and dream places around the world. Here you can find your right destination.</p>
            <a href="/gallery"  className="text-center mt-4">
          <button className="bg-yellow-500 text-gray-800 px-6 py-2 rounded transition hover:bg-yellow-600">View All</button>
        </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "https://github.com/Github-Anjali/CODSOFT/blob/main/Landing%20page/gallery-1.jpg?raw=true",
              "https://github.com/Github-Anjali/CODSOFT/blob/main/Landing%20page/gallery-2.jpg?raw=true",
              "https://images.unsplash.com/photo-1741807117240-0aee0cd41d25?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDd8RnpvM3p1T0hONnd8fGVufDB8fHx8fA%3D%3D",
              "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzNjUyOXwwfDF8c2VhcmNofDF8fHRyaXAlMjBnaWZ0fGVufDB8fHx8MTYyMjY0MjY0NQ&ixlib=rb-1.2.1&q=80&w=400"
            ].map((img, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden transition transform hover:scale-105 hover:shadow-xl">
                <img src={img} alt={`Gallery ${index + 1}`} className="w-full h-32 object-cover transition duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>
     
    
      {/* Subscribe Section */}
      <section id="contact" className="p-8 bg-gray-800">
        <h2 className="text-3xl font-bold text-center">Subscribe to Know More</h2>
        <p className="text-center mt-2">Stay updated with our latest trips and offers.</p>
        <div className="flex justify-center mt-4">
          <form className="flex">
            <input type="email" placeholder="Your email here" className="border rounded-l px-4 py-2" />
            <button className="bg-yellow-500 text-gray-800 px-4 py-2 rounded-r transition hover:bg-yellow-600">Send</button>
          </form>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="p-8 bg-gray-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h3 className="text-2xl font-bold">PackPal<span className="text-yellow-500">.</span></h3>
            <p>Explore your suitable and dream places around the world. Here you can find your right destination.</p>
          </div>
          <div>
            <h4 className="font-bold">Support</h4>
            <p>FAQs</p>
            <p>Terms & Conditions</p>
            <p>Privacy Policy</p>
            <p>Contact Us</p>
          </div>
          <div>
            <h4 className="font-bold">Address</h4>
            <p><span className="font-bold">Address:</span> Delhi, India</p>
            <p><span className="font-bold">Email:</span> info@PackPal.com</p>
            <p><span className="font-bold">Phone:</span> +91 9876545210</p>
          </div>
        </div>
        <div className="text-center mt-4">
          <p>Copyright © 2025 PackPal. | All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
  
};

export default LandingPage;