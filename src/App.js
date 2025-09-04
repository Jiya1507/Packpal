import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import store from './redux/store.jsx';
import Navbar from './components/Navbar';
import Navigation from './components/Navigation';
import LandingPage from './components/Landingpage.js';
import FeaturesSection from './components/FeaturesSection';
import NotFoundPage from './components/NotFound';
import Chatbot from './components/Chatbot';
import ErrorBoundary from './components/Errorboundry.js';
import { AuthProvider } from './context/AuthContext';
import LoginForm from './components/Sign.js';
import SignUpForm from './components/Login.js'
import { GoogleOAuthProvider } from '@react-oauth/google';
import CustomerReviews from './components/CustomerReviews.js';
import Itinerary from './components/Itinerary.js';
import Gallery from './components/Gallery.js';
import Destinations from './components/Destinations.js';
import Diary from './components/Diary.js';
import LandingPage2 from './components/Landingpage2.js';
import ProfileDashboard from './components/ProfileDashboard.js';
function App() {
  return (
    <GoogleOAuthProvider clientId="126143874267-aqegbhd8ndisthik4pq462jqoj319bvq.apps.googleusercontent.com">
    <Provider store={store}>
    <AuthProvider>
    <Router>
      <ErrorBoundary>
        
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/landingpage2" element={<LandingPage2 />} />
          <Route path="/profiledashboard" element={<ProfileDashboard />} />
          <Route path="/navbar2" element={<Navigation/>} />
          <Route path="/Features" element={<FeaturesSection />} />
          <Route path="/reviews" element={<CustomerReviews />} />
          <Route path="/itinerary" element={<Itinerary />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/navbar" element={<Navbar />} />
          <Route path="/diary" element={<Diary/>} />
          <Route path="/signup" element={<SignUpForm/>} />
          <Route path="/login" element={<LoginForm/>} />
          <Route path="*" element={<NotFoundPage/>} />
        </Routes>
        <Chatbot />
      </ErrorBoundary>
    </Router>
    </AuthProvider>
    </Provider>
    </GoogleOAuthProvider>
  );
}

export default App;