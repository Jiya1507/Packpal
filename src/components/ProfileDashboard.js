import { useState, useRef } from 'react';
import { FiSearch, FiClock, FiUser, FiMail, FiMap, FiLogOut, FiCamera } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const ProfileDashboard = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [user, setUser] = useState({
    name: 'Example User',
    email: 'timepass@example.com',
    profilePicture: 'https://randomuser.me/api/portraits/men/9.jpg',
    searchHistory: [
      'Patna, Bihar - Summer 2023',
      'Triputi, Andhra Pradesh - Spring 2022',
      'Nagarcoil, Tamil Nadu - Winter 2021'
    ],
    itineraries: [
      {
        id: 1,
        title: 'Goa Adventure',
        date: 'July 15-30, 2023',
        destinations: ['North Goa', 'South Goa', 'Dudhsagar Falls']
      },
      {
        id: 2,
        title: 'Coorg Exploration',
        date: 'April 5-20, 2022',
        destinations: ['Madikeri', 'Abbey Falls', 'Dubare Elephant Camp']
      }
    ]
  });
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const fileInputRef = useRef(null);
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    // Redirect to home page after logout
    window.location.href = '/';
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }
    // Here you would typically call an API to change the password
    alert('Password changed successfully!');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordError('');
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUser({
          ...user,
          profilePicture: event.target.result
        });
        // Here you would typically upload the image to your server
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <span className="text-2xl font-bold text-blue-900">Pack<span className="text-yellow-500">Pal.</span></span>
          <p className="text-gray-400">Your travel companion</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-1/4 bg-gray-800 rounded-lg p-6">
            <div className="flex flex-col items-center mb-6">
              <div className="relative group">
                <img 
                  src={user.profilePicture} 
                  alt="Profile" 
                  className="w-24 h-24 rounded-full object-cover border-4 border-blue-400 mb-7"
                />
                <button 
                  onClick={triggerFileInput}
                  className="absolute bottom-2 right-2 bg-blue-600 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <FiCamera className="text-white" />
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleProfilePictureChange}
                  accept="image/*"
                  className="hidden"
                />
              </div>
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-gray-400 text-sm">{user.email}</p>
            </div>

            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activeTab === 'profile' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
              >
                <FiUser className="text-lg" />
                <span>Profile</span>
              </button>
              <button
                onClick={() => setActiveTab('itineraries')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activeTab === 'itineraries' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
              >
                <FiMap className="text-lg" />
                <span>My Itineraries</span>
              </button>
              <button 
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700"
              >
                <FiLogOut className="text-lg" />
                <span>Logout</span>
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="w-full lg:w-3/4 bg-gray-800 rounded-lg p-6">
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-2xl font-semibold mb-6">Profile Information</h2>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gray-700 p-3 rounded-full">
                      <FiMail className="text-blue-400 text-xl" />
                    </div>
                    <div>
                      <h3 className="text-gray-400 text-sm">Email Address</h3>
                      <p className="text-lg">{user.email}</p>
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t border-gray-700">
                    <h3 className="text-lg font-medium mb-4">Account Settings</h3>
                    <div className="space-y-4">
                      <form onSubmit={handlePasswordChange} className="space-y-4">
                        <div>
                          <label htmlFor="newPassword" className="block text-sm font-medium text-gray-400 mb-1">
                            New Password
                          </label>
                          <input
                            type="password"
                            id="newPassword"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full px-4 py-2 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter new password"
                          />
                        </div>
                        <div>
                          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-400 mb-1">
                            Confirm Password
                          </label>
                          <input
                            type="password"
                            id="confirmPassword"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-2 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Confirm new password"
                          />
                        </div>
                        {passwordError && (
                          <p className="text-red-400 text-sm">{passwordError}</p>
                        )}
                        <button 
                          type="submit"
                          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                        >
                          Change Password
                        </button>
                      </form>
                      <button 
                        onClick={triggerFileInput}
                        className="w-full sm:w-auto bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg flex items-center justify-center space-x-2"
                      >
                        <FiCamera />
                        <span>Update Profile Picture</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <div>
                <h2 className="text-2xl font-semibold mb-6">Search History</h2>
                <div className="space-y-4">
                  {user.searchHistory.map((search, index) => (
                    <div key={index} className="bg-gray-700 p-4 rounded-lg flex items-start">
                      <FiClock className="text-blue-400 mt-1 mr-4" />
                      <div>
                        <p>{search}</p>
                        <p className="text-sm text-gray-400 mt-1">Searched {Math.floor(Math.random() * 12) + 1} months ago</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'itineraries' && (
              <div>
                <h2 className="text-2xl font-semibold mb-6">My Itineraries</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {user.itineraries.map(itinerary => (
                    <div key={itinerary.id} className="bg-gray-700 rounded-lg overflow-hidden border border-gray-600 hover:border-blue-400 transition-colors">
                      <div className="p-6">
                        <h3 className="text-xl font-medium mb-2">{itinerary.title}</h3>
                        <p className="text-blue-400 mb-4 flex items-center">
                          <FiMap className="mr-2" />
                          {itinerary.date}
                        </p>
                        <div className="mb-4">
                          <h4 className="text-gray-400 text-sm mb-2">Destinations:</h4>
                          <div className="flex flex-wrap gap-2">
                            {itinerary.destinations.map((dest, idx) => (
                              <span key={idx} className="bg-gray-600 px-3 py-1 rounded-full text-sm">
                                {dest}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDashboard;