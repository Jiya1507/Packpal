import React, { useState, useEffect, useRef } from 'react';
import { Box, TextField, IconButton, Paper, Typography, Avatar, Fab, Link, Switch, FormControlLabel, Tooltip } from '@mui/material';
import { Send as SendIcon, Close as CloseIcon, Mic as MicIcon, MicOff as MicOffIcon, Brightness4 as DarkModeIcon, Brightness7 as LightModeIcon } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const messagesEndRef = useRef(null);

  // Initialize speech recognition
  useEffect(() => {
    if (window.SpeechRecognition || window.webkitSpeechRecognition) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
        handleSend(transcript);
      };

      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const toggleListening = () => {
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Send a welcome message when the chat opens
    if (isOpen && messages.length === 0) {
      setMessages([{
        text: `<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <h3 style="color: #1976d2; margin-bottom: 10px;">Namaste! 👋</h3>
  <p>I'm <strong>SafarKaDagar</strong>, your intelligent travel companion. I can help you with:</p>
  <ul style="margin-top: 8px; margin-bottom: 12px;">
    <li>🌤 Weather information for any destination</li>
    <li>🗺 Travel recommendations and tips</li>
    <li>🏛 Local attractions and experiences</li>
    <li>🎭 Cultural insights and traditions</li>
    <li>🚗 Transportation and accommodation advice</li>
  </ul>
  <p>What would you like to know?</p>
</div>`,
        sender: 'bot'
      }]);
    }
  }, [isOpen]);

  const getWeatherData = async (location) => {
    try {
      console.log('Fetching weather for:', location);
      console.log('OpenWeather API Key:', process.env.REACT_APP_OPENWEATHER_API_KEY);
      const apiKey = process.env.REACT_APP_OPENWEATHER_API_KEY;
      
      if (!apiKey) {
        console.error('OpenWeather API key is missing');
        return { error: 'API_KEY_MISSING' };
      }

      // Try with exact location
      const response = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
          params: {
            q: location,
            appid: apiKey,
            units: 'metric'
          }
        }
      );

      if (response.data && response.data.cod === 200) {
        console.log('Weather data received:', response.data);
        return response.data;
      }

      // Try with country code for India if first attempt failed
      const responseWithCountry = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
          params: {
            q: `${location},IN`, // Correctly enclosed in backticks
            appid: apiKey,
            units: 'metric'
          }
        }
      );

      if (responseWithCountry.data && responseWithCountry.data.cod === 200) {
        console.log('Weather data received with country code:', responseWithCountry.data);
        return responseWithCountry.data;
      }

      // Try with coordinates if both attempts failed
      try {
        // Use a geocoding service to get coordinates
        const geocodeResponse = await axios.get(
          "https://api.openweathermap.org/geo/1.0/direct",
          {
            params: {
              q: location,
              limit: 1,
              appid: apiKey
            }
          }
        );

        if (geocodeResponse.data && geocodeResponse.data.length > 0) {
          const { lat, lon } = geocodeResponse.data[0];
          console.log('Geocoding successful, coordinates:', lat, lon);
          
          // Get weather by coordinates
          const coordResponse = await axios.get(
            "https://api.openweathermap.org/data/2.5/weather",
            {
              params: {
                lat: lat,
                lon: lon,
                appid: apiKey,
                units: 'metric'
              }
            }
          );
          
          if (coordResponse.data && coordResponse.data.cod === 200) {
            console.log('Weather data received by coordinates:', coordResponse.data);
            return coordResponse.data;
          }
        }
      } catch (geocodeError) {
        console.error('Geocoding error:', geocodeError);
      }

      console.log('Weather API response:', responseWithCountry.data);
      return { error: 'CITY_NOT_FOUND' };
    } catch (error) {
      console.error('Weather API Error:', error.response ? error.response.data : error.message);
      if (error.response && error.response.status === 401) {
        console.error('API Key issue. Current key:', process.env.REACT_APP_OPENWEATHER_API_KEY);
        return { error: 'API_KEY_INVALID' };
      }
      return { error: 'API_ERROR' };
    }
  };

  const getAirQuality = async (lat, lon) => {
    try {
      console.log('Fetching air quality for coordinates:', lat, lon);
      const apiKey = process.env.REACT_APP_OPENWEATHER_API_KEY;
      
      const response = await axios.get(
        "https://api.openweathermap.org/data/2.5/air_pollution",
        {
          params: {
            lat: lat,
            lon: lon,
            appid: apiKey
          }
        }
      );
      console.log('Air quality data received:', response.data);
      return response.data;
    } catch (error) {
      console.error('Air Quality API Error:', error.response ? error.response.data : error.message);
      return null;
    }
  };

  const getGoogleSearchResults = async (query) => {
    try {
      console.log('Fetching Google search results for:', query);
      const response = await axios.get(
        "https://www.googleapis.com/customsearch/v1", // Enclosed the URL in quotes
        {
          params: {
            key: process.env.REACT_APP_GOOGLE_SEARCH_API_KEY,
            cx: process.env.REACT_APP_GOOGLE_SEARCH_ENGINE_ID,
            q: query,
            num: 5
          }
        }
      );
      console.log('Google search results received:', response.data);
      
      // Process and clean the search results
      if (response.data.items && response.data.items.length > 0) {
        return response.data.items.map(item => {
          // Extract just the title and snippet, removing any website references
          const title = item.title.replace(/ - .$/, '').replace(/ \| .$/, '').replace(/ \|.*$/, '');
          const snippet = item.snippet.replace(/\.\.\.$/, '').replace(/\.\.\.$/, '');
          
          return {
            title: title,
            snippet: snippet,
            link: item.link,
            displayLink: item.displayLink
          };
        });
      }
      return [];
    } catch (error) {
      console.error('Google Search API Error:', error);
      return [];
    }
  };

  // Format factual responses
  const formatFactualResponse = (text, topic) => {
    // For factual responses, keep it concise and focused
    const sentences = text.split(/(?<=[.!?])\s+/);
    
    // Filter sentences that contain the topic or are likely to be informative
    const relevantSentences = sentences.filter(sentence => 
      sentence.toLowerCase().includes(topic) || 
      sentence.length > 20
    );
    
    // Limit to 2-3 sentences for factual responses
    if (relevantSentences.length > 3) {
      return relevantSentences.slice(0, 3).join(' ');
    }
    
    return relevantSentences.join(' ');
  };
  
  // Format travel-related responses
  const formatTravelResponse = (text, topic) => {
    // Extract key travel information
    const sentences = text.split(/(?<=[.!?])\s+/);
    const travelInfo = sentences.filter(sentence => 
      sentence.toLowerCase().includes('visit') || 
      sentence.toLowerCase().includes('attraction') || 
      sentence.toLowerCase().includes('tourist') || 
      sentence.toLowerCase().includes('travel') || 
      sentence.toLowerCase().includes('destination') ||
      sentence.toLowerCase().includes('place') ||
      sentence.toLowerCase().includes('location')
    );
    
    if (travelInfo.length > 0) {
      return travelInfo.join(' ');
    }
    
    return text;
  };
  
  // Format food-related responses
  const formatFoodResponse = (text, topic) => {
    // Extract key food information
    const sentences = text.split(/(?<=[.!?])\s+/);
    const foodInfo = sentences.filter(sentence => 
      sentence.toLowerCase().includes('food') || 
      sentence.toLowerCase().includes('cuisine') || 
      sentence.toLowerCase().includes('dish') || 
      sentence.toLowerCase().includes('restaurant') || 
      sentence.toLowerCase().includes('eat') ||
      sentence.toLowerCase().includes('dining') ||
      sentence.toLowerCase().includes('meal')
    );
    
    if (foodInfo.length > 0) {
      return foodInfo.join(' ');
    }
    
    return text;
  };
  
  // Format general responses
  const formatGeneralResponse = (text, topic) => {
    // For general responses, just ensure it's concise and focused
    const sentences = text.split(/(?<=[.!?])\s+/);
    
    // Limit to 3-4 sentences for general responses
    if (sentences.length > 4) {
      return sentences.slice(0, 4).join(' ');
    }
    
    return text;
  };

  // Function to select the best source and format the response
  const selectBestSource = (searchResults, query) => {
    if (!searchResults || searchResults.length === 0) {
      return {
        content: "I couldn't find relevant information for your query.",
        source: null
      };
    }

    // Clean up the query to identify the main topic
    const cleanQuery = query.toLowerCase()
      .replace(/what is|who is|where is|when|how|tell me about|information about|details about|describe|explain|define|meaning of/g, '')
      .trim();
    
    // Determine the type of query
    const isFactualQuery = query.toLowerCase().includes('what is') || 
                          query.toLowerCase().includes('who is') || 
                          query.toLowerCase().includes('when') || 
                          query.toLowerCase().includes('where is') || 
                          query.toLowerCase().includes('how many') ||
                          query.toLowerCase().includes('define') ||
                          query.toLowerCase().includes('meaning of');
    
    const isTravelQuery = query.toLowerCase().includes('travel') || 
                         query.toLowerCase().includes('tourism') || 
                         query.toLowerCase().includes('visit') || 
                         query.toLowerCase().includes('tourist');
    
    const isFoodQuery = query.toLowerCase().includes('food') || 
                       query.toLowerCase().includes('cuisine') || 
                       query.toLowerCase().includes('eat') || 
                       query.toLowerCase().includes('restaurant');
    
    // Select the best source based on query type
    let bestSourceIndex = 0;
    
    // For factual queries, prefer authoritative sources
    if (isFactualQuery) {
      // Look for authoritative sources like Wikipedia, Britannica, etc.
      const authoritativeSources = ['wikipedia', 'britannica', 'encyclopedia', 'dictionary', 'merriam-webster'];
      
      for (let i = 0; i < searchResults.length; i++) {
        const source = searchResults[i];
        if (authoritativeSources.some(auth => source.displayLink.toLowerCase().includes(auth))) {
          bestSourceIndex = i;
          break;
        }
      }
    }
    // For travel queries, prefer travel-specific sources
    else if (isTravelQuery) {
      // Look for travel-specific sources
      const travelSources = ['tripadvisor', 'lonelyplanet', 'travel', 'tourism', 'visit'];
      
      for (let i = 0; i < searchResults.length; i++) {
        const source = searchResults[i];
        if (travelSources.some(travel => source.displayLink.toLowerCase().includes(travel))) {
          bestSourceIndex = i;
          break;
        }
      }
    }
    // For food queries, prefer food-specific sources
    else if (isFoodQuery) {
      // Look for food-specific sources
      const foodSources = ['food', 'cuisine', 'recipe', 'restaurant', 'zomato', 'yelp'];
      
      for (let i = 0; i < searchResults.length; i++) {
        const source = searchResults[i];
        if (foodSources.some(food => source.displayLink.toLowerCase().includes(food))) {
          bestSourceIndex = i;
          break;
        }
      }
    }
    
    // Get the best source
    const bestSource = searchResults[bestSourceIndex];
    
    // Clean up the content
    let content = bestSource.snippet;
    
    // Remove common irrelevant phrases
    content = content
      .replace(/click here|read more|learn more|find out more|see more|view more|visit our website|visit website|visit this website|visit the website|visit this page|visit the page|visit this link|visit the link|visit this site|visit the site|visit this page|visit the page|visit this link|visit the link|visit this site|visit the site/g, '')
      .replace(/\.\.\.$/, '')
      .replace(/\.\.\.$/, '');
    
    // Format the content based on the query type
    if (isFactualQuery) {
      // For factual queries, keep it concise
      content = formatFactualResponse(content, cleanQuery);
    } else if (isTravelQuery) {
      // For travel queries, focus on travel information
      content = formatTravelResponse(content, cleanQuery);
    } else if (isFoodQuery) {
      // For food queries, focus on food information
      content = formatFoodResponse(content, cleanQuery);
    } else {
      // For general queries, ensure it's concise
      content = formatGeneralResponse(content, cleanQuery);
    }
    
    // Combine information from multiple sources if needed for completeness
    if (searchResults.length > 1 && content.length < 200) {
      // If the content is too short, add information from other sources
      for (let i = 1; i < searchResults.length; i++) {
        if (i === bestSourceIndex) continue;
        
        let additionalContent = searchResults[i].snippet
          .replace(/click here|read more|learn more|find out more|see more|view more|visit our website|visit website|visit this website|visit the website|visit this page|visit the page|visit this link|visit the link|visit this site|visit the site|visit this page|visit the page|visit this link|visit the link|visit this site|visit the site/g, '')
          .replace(/\.\.\.$/, '')
          .replace(/\.\.\.$/, '');
        
        // Check if this additional content has new information
        const sentences = additionalContent.split(/(?<=[.!?])\s+/);
        let newInfo = '';
        
        for (const sentence of sentences) {
          // Check if this sentence contains new information not already in the content
          if (sentence.length > 20 && !content.includes(sentence.substring(0, 20))) {
            newInfo += sentence.trim() + ' ';
          }
        }
        
        if (newInfo) {
          content += ' ' + newInfo;
        }
        
        // If we have enough content, stop adding more
        if (content.length > 500) break;
      }
    }
    
    // Ensure the content ends with a proper sentence
    if (!content.endsWith('.') && !content.endsWith('!') && !content.endsWith('?')) {
      content += '.';
    }
    
    return {
      content: content,
      source: bestSource.displayLink
    };
  };

  const handleSend = async (message = input) => {
    // Ensure message is a string and handle empty input
    if (!message || typeof message !== 'string') {
      return;
    }

    const userMessageText = message.trim();
    if (!userMessageText) {
      return;
    }

    setMessages(prev => [...prev, { text: userMessageText, sender: 'user' }]);
    setInput('');

    let botResponseText = '';
    let processedResponse = '';

    try {
      const lowerCaseMessage = userMessageText.toLowerCase();
      const isWeatherQuery = lowerCaseMessage.includes('weather') || 
                           lowerCaseMessage.includes('temperature') || 
                           lowerCaseMessage.includes('climate');
      let weatherLocation = '';

      // --- Weather location extraction ---
      if (isWeatherQuery) {
        if (lowerCaseMessage.includes(' in ')) {
          weatherLocation = userMessageText.split(/ in /i)[1]?.trim();
        } else if (lowerCaseMessage.includes(' at ')) {
          weatherLocation = userMessageText.split(/ at /i)[1]?.trim();
        } else if (lowerCaseMessage.includes(' of ')) {
          weatherLocation = userMessageText.split(/ of /i)[1]?.trim();
        } else if (lowerCaseMessage.includes(' for ')) {
          weatherLocation = userMessageText.split(/ for /i)[1]?.trim();
        }
        if (!weatherLocation) {
          const words = userMessageText.split(' ');
          if (words.length > 1 && !['weather', 'temperature', 'climate'].includes(words[words.length - 1].toLowerCase())) {
            weatherLocation = words[words.length - 1]?.trim();
          }
        }
        weatherLocation = weatherLocation?.replace(/[?.,!]$/, '').trim();
      }

      let weatherData = null;
      if (isWeatherQuery && weatherLocation) {
        console.log('Processing weather query for location:', weatherLocation);
        weatherData = await getWeatherData(weatherLocation);
        
        if (weatherData && !weatherData.error) {
          const temp = weatherData.main.temp;
          const feelsLike = weatherData.main.feels_like;
          const humidity = weatherData.main.humidity;
          const windSpeed = weatherData.wind.speed;
          const description = weatherData.weather[0].description;
          const sunrise = new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString();
          const sunset = new Date(weatherData.sys.sunset * 1000).toLocaleTimeString();

          botResponseText = `<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <h3 style="color: #1976d2; margin-bottom: 10px;">🌍 Weather in ${weatherData.name}, ${weatherData.sys.country}</h3>
  <div style="background-color: #f5f5f5; padding: 12px; border-radius: 8px; margin-bottom: 12px;">
    <p><strong>🌡 Temperature:</strong> ${temp}°C (Feels like ${feelsLike}°C)</p>
    <p><strong>🌤 Condition:</strong> ${description}</p>
    <p><strong>💧 Humidity:</strong> ${humidity}%</p>
    <p><strong>💨 Wind Speed:</strong> ${windSpeed} m/s</p>
    <p><strong>🌅 Sunrise:</strong> ${sunrise}</p>
    <p><strong>🌇 Sunset:</strong> ${sunset}</p>
  </div>`;

          // Get air quality data
          const airQualityData = await getAirQuality(weatherData.coord.lat, weatherData.coord.lon);
          if (airQualityData && airQualityData.list && airQualityData.list[0]) {
            const aqi = airQualityData.list[0].main.aqi;
            const aqiLevels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
            const aqiDescription = aqiLevels[aqi - 1] || 'Unknown';
            
            botResponseText += `<div style="background-color: #e8f5e9; padding: 12px; border-radius: 8px; margin-bottom: 12px;">
  <p><strong>Air Quality (AQI):</strong> ${aqi} - ${aqiDescription}</p>`;
            
            // Add air quality advice
            if (aqi <= 2) {
              botResponseText += `<p>😊 Air quality is good! Perfect for outdoor activities.</p>`;
            } else if (aqi === 3) {
              botResponseText += `<p>⚠ Moderate air quality. Sensitive individuals should limit outdoor activities.</p>`;
            } else {
              botResponseText += `<p>😷 Poor air quality. Consider limiting outdoor activities and wearing a mask.</p>`;
            }
            botResponseText += `</div>`;
          }

          // Add weather-based advice
          botResponseText += `<div style="background-color: #e3f2fd; padding: 12px; border-radius: 8px;">`;
          const weatherMain = weatherData.weather[0].main.toLowerCase();
          if (weatherMain.includes('rain')) {
            botResponseText += `<p>🌧 Don't forget your umbrella!</p>`;
          } else if (temp > 30) {
            botResponseText += `<p>☀ It's hot! Stay hydrated and protect yourself from the sun.</p>`;
          } else if (temp < 15) {
            botResponseText += `<p>❄ It's chilly! Dress warmly.</p>`;
          } else {
            botResponseText += `<p>👍 Pleasant weather conditions!</p>`;
          }
          botResponseText += `</div></div>`;

        } else {
          console.log('Weather API failed or city not found:', weatherLocation);
          botResponseText = `<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <p>I couldn't find weather information for "${weatherLocation}". Please check the spelling or try a different location.</p>
</div>`;
        }
      } else {
        // For non-weather queries, use Google Search API
        console.log('Processing non-weather query:', userMessageText);
        const searchResults = await getGoogleSearchResults(userMessageText);
        
        if (searchResults.length > 0) {
          // Select the best source and format the response
          const { content, source } = selectBestSource(searchResults, userMessageText);
          
          // Determine the appropriate heading based on the query
          let heading = "Here's what I found:";
          if (userMessageText.toLowerCase().includes('travel') || 
              userMessageText.toLowerCase().includes('tourism') || 
              userMessageText.toLowerCase().includes('visit')) {
            heading = "Travel Information:";
          } else if (userMessageText.toLowerCase().includes('food') || 
                     userMessageText.toLowerCase().includes('cuisine') || 
                     userMessageText.toLowerCase().includes('eat')) {
            heading = "Food Information:";
          } else if (userMessageText.toLowerCase().includes('what is') || 
                     userMessageText.toLowerCase().includes('who is') || 
                     userMessageText.toLowerCase().includes('define')) {
            heading = "Definition:";
          }
          
          botResponseText = `<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <h3 style="color: #1976d2; margin-bottom: 10px;">${heading}</h3>
  <div style="background-color: #f5f5f5; padding: 12px; border-radius: 8px; margin-bottom: 12px;">
    <p>${content}</p>
  </div>`;
          
          botResponseText += `</div>`;
          
          // Add relevant links based on query type
          const queryIncludesFood = lowerCaseMessage.includes('food') || lowerCaseMessage.includes('cuisine') || lowerCaseMessage.includes('eat') || lowerCaseMessage.includes('restaurant');
          const queryIncludesDirections = lowerCaseMessage.includes('how to reach') || lowerCaseMessage.includes('directions') || lowerCaseMessage.includes('route');
          
          if (queryIncludesFood || queryIncludesDirections) {
            botResponseText += `<div style="background-color: #e3f2fd; padding: 12px; border-radius: 8px;">`;
            
            if (queryIncludesFood) {
              botResponseText += `<p>For restaurant reviews, check: <a href="https://www.zomato.com/search?q=${userMessageText.toLowerCase().replace(/ /g, '+')}" target="_blank" rel="noopener noreferrer" style="color: #1976d2; text-decoration: underline;">Zomato</a></p>`;
            }
            
            if (queryIncludesDirections) {
              botResponseText += `<p>For directions, see: <a href="https://www.google.com/maps/search/?api=1&query=${userMessageText.toLowerCase().replace(/ /g, '+')}" target="_blank" rel="noopener noreferrer" style="color: #1976d2; text-decoration: underline;">Google Maps</a></p>`;
            }
            
            botResponseText += `</div>`;
          }
        } else {
          botResponseText = `<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <p>I couldn't find relevant information for your query. Please try rephrasing your question.</p>
</div>`;
        }
      }

      // Final processing for links
      processedResponse = botResponseText;

    } catch (error) {
      console.error('Error in handleSend:', error);
      processedResponse = `<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <p>I encountered an unexpected issue. Please try again.</p>
</div>`;
    } finally {
      setMessages(prev => [...prev, { text: processedResponse || "...", sender: 'bot' }]);
    }
  };

  const chatVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    exit: {
      opacity: 0,
      y: 20,
      scale: 0.95,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 1, 1],
      },
    },
  };

  // Define theme colors based on dark mode
  const theme = {
    background: darkMode ? '#121212' : '#ffffff',
    text: darkMode ? '#e0e0e0' : '#212121',
    primary: '#1976d2',
    secondary: darkMode ? '#bb86fc' : '#f50057',
    paper: darkMode ? '#1e1e1e' : '#f5f5f5',
    border: darkMode ? '#333333' : '#e0e0e0',
    userBubble: darkMode ? '#0d47a1' : '#e3f2fd',
    botBubble: darkMode ? '#1e1e1e' : '#fff3e0',
  };

  return (
    <>
      <Fab
        color="yellow"
        aria-label="chat"
        onClick={() => setIsOpen(!isOpen)}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1000,
        }}
      >
        <Avatar
          src="https://media.istockphoto.com/id/1195743934/vector/cute-panda-character-vector-design.jpg?s=612x612&w=0&k=20&c=J3ht-bKADmsXvF6gFIleRtfJ6NGhXnfIsrwlsUF8w80="
          alt="Chatbot Avatar"
          sx={{ width: 40, height: 40 }}
        />
      </Fab>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chat-window"
            variants={chatVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{
              position: 'fixed',
              bottom: 96,
              right: 24,
              width: 350,
              maxWidth: '90vw',
              height: 500,
              backgroundColor: theme.background,
              color: theme.text,
              borderRadius: 8,
              boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              zIndex: 1000,
              border: `1px solid ${theme.border}`,
            }}
          >
            <Paper
              elevation={3}
              sx={{
                p: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: darkMode ? '#1e1e1e' : '#f0f0f0',
                color: theme.text,
              }}
            >
              <Typography variant="h6" component="div">
                SafarKaDagar
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Tooltip title={darkMode ? "Light Mode" : "Dark Mode"}>
                  <IconButton onClick={toggleDarkMode} color="inherit">
                    {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
                  </IconButton>
                </Tooltip>
                <IconButton onClick={() => setIsOpen(false)} aria-label="close" color="inherit">
                  <CloseIcon />
                </IconButton>
              </Box>
            </Paper>

            <Box
              sx={{
                flexGrow: 1,
                p: 2,
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: theme.background,
              }}
            >
              {messages.map((message, index) => (
                <Box
                  key={index}
                  sx={{
                    maxWidth: '80%',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    marginBottom: '8px',
                    alignSelf: message.sender === 'user' ? 'flex-end' : 'flex-start',
                    backgroundColor: message.sender === 'user' ? theme.userBubble : theme.botBubble,
                    color: theme.text,
                    wordBreak: 'break-word',
                  }}
                >
                  <Typography variant="body1" dangerouslySetInnerHTML={{ __html: message.text }} />
                </Box>
              ))}
              <div ref={messagesEndRef} />
            </Box>

            <Paper
              elevation={3}
              sx={{
                p: 2,
                display: 'flex',
                alignItems: 'center',
                backgroundColor: darkMode ? '#1e1e1e' : '#f0f0f0',
                color: theme.text,
              }}
            >
              <TextField
                fullWidth
                placeholder="Type a message..."
                variant="outlined"
                size="small"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend(input);
                  }
                }}
                sx={{ 
                  mr: 1,
                  '& .MuiOutlinedInput-root': {
                    color: theme.text,
                    '& fieldset': {
                      borderColor: theme.border,
                    },
                    '&:hover fieldset': {
                      borderColor: theme.primary,
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: theme.primary,
                    },
                  },
                  '& .MuiInputBase-input::placeholder': {
                    color: darkMode ? '#aaa' : '#666',
                    opacity: 1,
                  },
                }}
              />
              <Tooltip title={isListening ? "Stop Listening" : "Voice Input"}>
                <IconButton 
                  color={isListening ? "secondary" : "primary"} 
                  aria-label="voice input" 
                  onClick={toggleListening}
                  disabled={!recognition}
                >
                  {isListening ? <MicOffIcon /> : <MicIcon />}
                </IconButton>
              </Tooltip>
              <IconButton 
                color="primary" 
                aria-label="send" 
                onClick={() => handleSend(input)}
                disabled={!input.trim()}
              >
                <SendIcon />
              </IconButton>
            </Paper>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;