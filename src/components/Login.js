import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';
import { Link} from 'react-router-dom';

function LoginForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { SignUp } = useAuth();
  const clientId = process.env.REACT_APP_GOOGLE_CLIENT_ID;
  console.log(clientId);
  const isSignUp = new URLSearchParams().get('sign-up') === 'true';

  const handleSubmit = (event) => {
    event.preventDefault();

    // Basic validation
    if (!firstName || !lastName || !email || !password) {
      alert('Please fill in all fields.');
      return;
    }

    // Form is valid - proceed with login
    console.log('Login submitted:', { firstName, lastName, email, password });
    
    // Clear form
    setFirstName('');
    setLastName('');
    setEmail('');
    setPassword('');

    // Navigate to home page
    navigate('/Landingpage2');
  };
  const handleGoogleSuccess = (credentialResponse) => {
    console.log('Google login successful', credentialResponse);
    handleGoogleLogin(credentialResponse);
  };

  const handleGoogleError = () => {
    console.error('Google sign-up failed');
  };



  return (
    <div
      className="h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1629287884599-9bf15e67ad53?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      }}
    >
      <div className="bg-blue-100 bg-opacity-50 p-8 rounded-lg shadow-md backdrop-blur-md w-[90%] max-w-md">
        <h2 className="text-center text-2xl font-serif italic mb-6">
          Sign Up to Plan
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="First name"
              className="w-1/2 p-3 bg-yellow-100 placeholder-black rounded-md focus:outline-none"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Last name"
              className="w-1/2 p-3 bg-yellow-100 placeholder-black rounded-md focus:outline-none"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>
          <input
            type="email"
            placeholder="E-mail id"
            className="w-full p-3 bg-yellow-100 placeholder-black rounded-md focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 bg-yellow-100 placeholder-black rounded-md focus:outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            
          />
           <p className="text-xs text-gray-900 mt-1">
                    Password must be at least 8 characters long with a number and special character.
                  </p>
          
          <button
            type="submit"
            className="w-full bg-yellow-300 py-3 rounded-full text-black font-bold hover:bg-yellow-400 transition"
          >
            Sign Up
          </button>
          <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={handleGoogleError}
          style={{ marginTop: '10px' }}
          logoAlignment='left'
        />
           <p className="text-center text-sm text-gray-900 mt-6">
          {isSignUp ? "Already have an account? " : "have an account? "}
          <Link
            to={isSignUp ? "/login" : "/login?sign-up=true"}
            className="text-travel-blue hover:underline"
          >
            {isSignUp ? "Sign up":"Log in" }
          </Link>
        </p>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;