import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import PackingSuggestions from '../components/PackingSuggestions';

const TravelPlanner = () => {
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [duration, setDuration] = useState('');
  const [tripPlan, setTripPlan] = useState(null);

  const generateTripPlan = () => {
    if (!destination || !travelDate || !duration) {
      Alert.alert('Missing Information', 'Please fill all fields');
      return;
    }

    const plan = {
      destination,
      travelDate,
      duration: parseInt(duration),
      weatherForecast: {
        temperature: Math.floor(Math.random() * 35) + 5,
        condition: ['Sunny', 'Cloudy', 'Rainy'][Math.floor(Math.random() * 3)],
        recommendation: getTravelRecommendation(destination)
      }
    };

    setTripPlan(plan);
  };

  const getTravelRecommendation = (city) => {
    const lowerCity = city.toLowerCase();
    if (lowerCity.includes('beach') || lowerCity.includes('island')) {
      return 'Perfect for swimming and sunbathing!';
    } else if (lowerCity.includes('mountain') || lowerCity.includes('alps')) {
      return 'Great for hiking and outdoor activities!';
    } else {
      return 'Ideal for sightseeing and urban exploration!';
    }
  };

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Travel Planner</Text>

      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Plan Your Trip</Text>
        
        <TextInput
          style={globalStyles.input}
          placeholder="Destination City"
          value={destination}
          onChangeText={setDestination}
        />
        
        <TextInput
          style={globalStyles.input}
          placeholder="Travel Date (YYYY-MM-DD)"
          value={travelDate}
          onChangeText={setTravelDate}
        />
        
        <TextInput
          style={globalStyles.input}
          placeholder="Duration (days)"
          value={duration}
          onChangeText={setDuration}
          keyboardType="numeric"
        />
        
        <TouchableOpacity 
          style={globalStyles.button}
          onPress={generateTripPlan}
        >
          <Text style={globalStyles.buttonText}>Generate Trip Plan</Text>
        </TouchableOpacity>
      </View>

      {tripPlan && (
        <View style={globalStyles.card}>
          <Text style={globalStyles.subtitle}>Your Trip to {tripPlan.destination}</Text>
          <Text style={globalStyles.text}>📅 Date: {tripPlan.travelDate}</Text>
          <Text style={globalStyles.text}>⏱️ Duration: {tripPlan.duration} days</Text>
          <Text style={globalStyles.text}>🌡️ Expected Temp: {tripPlan.weatherForecast.temperature}°C</Text>
          <Text style={globalStyles.text}>💡 {tripPlan.weatherForecast.recommendation}</Text>
        </View>
      )}

      {tripPlan && (
        <PackingSuggestions 
          destination={tripPlan.destination}
          duration={tripPlan.duration}
          weather={tripPlan.weatherForecast}
        />
      )}
    </ScrollView>
  );
};

export default TravelPlanner;