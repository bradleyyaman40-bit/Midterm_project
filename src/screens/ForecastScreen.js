import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import ForecastList from '../components/ForecastList';
import { useWeather } from '../hooks/useWeather';

const ForecastScreen = ({ route }) => {
  const { city } = route.params || {};
  const { forecast, loading, fetchWeatherByCity } = useWeather();
  const [selectedCity, setSelectedCity] = useState(city || 'Current Location');

  useEffect(() => {
    if (city) {
      fetchWeatherByCity(city);
      setSelectedCity(city);
    }
  }, [city]);

  const popularCities = ['New York', 'London', 'Tokyo', 'Paris', 'Sydney'];

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>5-Day Forecast</Text>
      <Text style={globalStyles.subtitle}>{selectedCity}</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', marginBottom: 16 }}>
          <TouchableOpacity
            style={[
              globalStyles.button,
              { 
                marginRight: 8,
                backgroundColor: selectedCity === 'Current Location' ? '#2f95dc' : '#ccc'
              }
            ]}
            onPress={() => setSelectedCity('Current Location')}
          >
            <Text style={globalStyles.buttonText}>Current Location</Text>
          </TouchableOpacity>
          
          {popularCities.map((cityName) => (
            <TouchableOpacity
              key={cityName}
              style={[
                globalStyles.button,
                { 
                  marginRight: 8,
                  backgroundColor: selectedCity === cityName ? '#2f95dc' : '#ccc'
                }
              ]}
              onPress={() => {
                setSelectedCity(cityName);
                fetchWeatherByCity(cityName);
              }}
            >
              <Text style={globalStyles.buttonText}>{cityName}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {loading ? (
        <ActivityIndicator size="large" color="#2f95dc" />
      ) : forecast.length > 0 ? (
        <ForecastList forecastData={forecast} />
      ) : (
        <Text style={globalStyles.text}>
          No forecast data available. Try searching for a city.
        </Text>
      )}
    </ScrollView>
  );
};

export default ForecastScreen;