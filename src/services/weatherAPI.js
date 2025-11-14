import axios from 'axios';

// Mock data for development
const mockWeatherData = {
  city: 'New York',
  temperature: 22,
  description: 'Clear sky',
  humidity: 65,
  windSpeed: 3.5,
  icon: '01d'
};

const mockForecastData = [
  { date: '2024-01-15', temp: 22, description: 'Sunny', icon: '01d' },
  { date: '2024-01-16', temp: 18, description: 'Cloudy', icon: '02d' },
  { date: '2024-01-17', temp: 15, description: 'Rain', icon: '10d' },
  { date: '2024-01-18', temp: 20, description: 'Partly Cloudy', icon: '03d' },
  { date: '2024-01-19', temp: 25, description: 'Sunny', icon: '01d' },
];

export const getWeatherByCity = async (city) => {
  try {
    // Mock implementation - replace with real API
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      ...mockWeatherData,
      city: city,
      temperature: Math.floor(Math.random() * 30) + 10
    };
  } catch (error) {
    throw new Error(`Failed to fetch weather for ${city}: ${error.message}`);
  }
};

export const getWeatherByCoords = async (lat, lon) => {
  try {
    // Mock implementation - replace with real API
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      ...mockWeatherData,
      temperature: Math.floor(Math.random() * 30) + 10
    };
  } catch (error) {
    throw new Error(`Failed to fetch weather by coordinates: ${error.message}`);
  }
};

export const getForecast = async (city) => {
  try {
    // Mock implementation - replace with real API
    await new Promise(resolve => setTimeout(resolve, 800));
    return mockForecastData;
  } catch (error) {
    throw new Error(`Failed to fetch forecast for ${city}: ${error.message}`);
  }
};