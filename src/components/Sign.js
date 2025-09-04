import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login, setUser } = useAuth();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email || !password) {
      alert('Please fill in all fields.');
      return;
    }

    login(email, password); // Update the user state
    navigate('/Landingpage2'); // Navigate to the landing page
  };

  const handleGoogleLogin = (credentialResponse) => {
    const { credential } = credentialResponse;
    console.log('Google Credential:', credential);

    // Simulate backend response
    const user = { name: 'Google User', email: 'googleuser@example.com' };
    setUser(user); // Update the user state
    navigate('/Landingpage2'); // Navigate to the landing page
  };

  const handleGoogleSuccess = (credentialResponse) => {
    console.log('Google login successful', credentialResponse);
    const handleGoogleLogin = (credentialResponse) => {
      const { credential } = credentialResponse;
      console.log('Google Credential:', credential);

      // Simulate backend response
      const user = { name: 'Google User', email: 'googleuser@example.com' };
      setUser(user); // Update the user state
      navigate('/Landingpage2'); // Navigate to the landing page
    };

    handleGoogleLogin(credentialResponse);
  };

  const handleGoogleError = () => {
    console.error('Google login failed');
  };

  return (
    <div
      className="h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1629287884599-9bf15e67ad53?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3f - 1.0.0&h=400')",
      }}
    >
      <form onSubmit={handleSubmit} className="bg-blue-100 bg-opacity-50 p-8 rounded-lg shadow-md backdrop-blur-md w-[90%] max-w-md">
        <h2 className="text-2xl mb-4">Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className=" w-full p-3 mb-4 bg-yellow-100 placeholder-black rounded-md focus:outline-none"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 bg-yellow-100 placeholder-black rounded-md focus:outline-none"
        />
        <button type="submit" className="w-full mb-4 bg-yellow-300 py-3 rounded-full text-black font-bold hover:bg-yellow-400 transition">
          Login
        </button>
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={handleGoogleError}
          style={{ marginTop: '10px' }}
          logoAlignment="left"
        />
      </form>
    </div>
  );
}

export default LoginForm;