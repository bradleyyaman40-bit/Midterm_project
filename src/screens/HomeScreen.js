import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  RefreshControl,
  ActivityIndicator
} from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import WeatherCard from '../components/WeatherCard';
import { useWeather } from '../hooks/useWeather';
import { useLocation } from '../hooks/useLocation';

const HomeScreen = ({ navigation }) => {
  const [city, setCity] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  
  const {
    currentWeather,
    loading,
    error,
    fetchWeatherByCity,
    fetchWeatherByCoords
  } = useWeather();

  const { location, getCurrentLocation } = useLocation();

  useEffect(() => {
    loadInitialWeather();
  }, []);

  useEffect(() => {
    if (location) {
      fetchWeatherByCoords(location.latitude, location.longitude);
    }
  }, [location]);

  const loadInitialWeather = async () => {
    try {
      await getCurrentLocation();
    } catch (err) {
      fetchWeatherByCity('New York');
    }
  };

  const handleSearch = () => {
    if (city.trim()) {
      fetchWeatherByCity(city.trim());
      setCity('');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    if (location) {
      await fetchWeatherByCoords(location.latitude, location.longitude);
    }
    setRefreshing(false);
  };

  if (loading && !currentWeather) {
    return (
      <View style={[globalStyles.container, globalStyles.center]}>
        <ActivityIndicator size="large" color="#2f95dc" />
        <Text style={{ marginTop: 10 }}>Loading weather data...</Text>
      </View>
    );
  }

  return (
    <ScrollView 
      style={globalStyles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Search City</Text>
        <View style={globalStyles.row}>
          <TextInput
            style={[globalStyles.input, { flex: 1, marginRight: 8 }]}
            placeholder="Enter city name"
            value={city}
            onChangeText={setCity}
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity 
            style={[globalStyles.button, { paddingHorizontal: 20 }]}
            onPress={handleSearch}
          >
            <Text style={globalStyles.buttonText}>Search</Text>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity 
          style={[globalStyles.button, { backgroundColor: '#34c759' }]}
          onPress={getCurrentLocation}
        >
          <Text style={globalStyles.buttonText}>Use My Location</Text>
        </TouchableOpacity>
      </View>

      {currentWeather && (
        <WeatherCard 
          weather={currentWeather} 
          onViewForecast={() => navigation.navigate('Forecast', { 
            city: currentWeather.city 
          })}
        />
      )}

      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Quick Actions</Text>
        <TouchableOpacity 
          style={globalStyles.button}
          onPress={() => navigation.navigate('Travel')}
        >
          <Text style={globalStyles.buttonText}>Plan a Trip</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[globalStyles.button, { backgroundColor: '#ff9500' }]}
          onPress={() => navigation.navigate('Forecast')}
        >
          <Text style={globalStyles.buttonText}>View 5-Day Forecast</Text>
        </TouchableOpacity>
      </View>

      {error && (
        <View style={[globalStyles.card, { backgroundColor: '#ff3b30' }]}>
          <Text style={[globalStyles.text, { color: 'white' }]}>
            Error: {error}
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

export default HomeScreen;