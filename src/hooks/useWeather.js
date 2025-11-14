import { useState, useEffect, useCallback } from 'react';
import { getWeatherByCity, getWeatherByCoords, getForecast } from '../services/weatherAPI';

export const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeatherByCity = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    try {
      const weatherData = await getWeatherByCity(city);
      setCurrentWeather(weatherData);
      
      const forecastData = await getForecast(city);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchWeatherByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const weatherData = await getWeatherByCoords(lat, lon);
      setCurrentWeather(weatherData);
      
      const forecastData = await getForecast(weatherData.city);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = () => setError(null);

  return {
    currentWeather,
    forecast,
    loading,
    error,
    fetchWeatherByCity,
    fetchWeatherByCoords,
    clearError,
  };
};