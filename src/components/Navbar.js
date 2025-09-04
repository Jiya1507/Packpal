import { useState, useEffect } from 'react';
import { Menu, X, Compass, MapPin, Home } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Itinerary', href: '/itinerary', icon: MapPin },
    { name: 'Trip Gallery', href: '/login', icon: Compass },
    { name: 'Destinations', href: '/login', icon: Compass },
    { name: 'Travel Diary', href: '/login', icon: Compass },
    { name: 'Reviews', href: '/reviews', icon: Compass },
  ];

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-gray/90 backdrop-blur-md shadow-sm py-3" : "bg-gray-900 py-2"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <NavLink to="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-blue-900">Pack<span className="text-yellow-500">Pal.</span></span>
        </NavLink>

        {/* Desktop Navigation */}

        
        <nav className="hidden md:flex items-center space-x-8">

      

          {navLinks.map(link => (
            <NavLink
              key={link.name}
              to={link.href}
              className={({ isActive }) => 
                `text-sm font-medium transition-colors relative ${
                  isActive ? "text-blue-500" : "text-gray-100 hover:text-blue-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          <NavLink to="/login" className="border border-gray-800 text-yellow-500 hover:bg-blue-500/5 py-2 px-4 rounded">
            Log in
          </NavLink>
          <NavLink to="/signup" className="bg-yellow-500 hover:bg-blue-600 text-white py-2 px-4 rounded">
            Sign up
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg animate-fade-in">
          <div className="container mx-auto px-4 py-4 flex flex-col">
            {navLinks.map(link => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) => 
                  `flex items-center py-3 px-4 rounded-md my-1 hover:bg-gray-50 ${
                    isActive ? "bg-gray-100 text-blue-500" : "text-gray-600"
                  }`
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <link.icon className="h-5 w-5 mr-3" />
                {link.name}
              </NavLink>
            ))}
            <div className="flex flex-col mt-4 gap-2 px-4">
              <NavLink 
                to="/login" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="w-full border border-gray-800 text-gray-800 hover:bg-blue-500/5 py-2 px-4 rounded"
              >
                Log in
              </NavLink>
              <NavLink 
                to="/signup" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
              >
                Sign up
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;