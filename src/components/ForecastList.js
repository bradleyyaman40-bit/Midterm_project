import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import { WEATHER_CONDITIONS } from '../utils/constants';

const ForecastList = ({ forecastData }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <View style={globalStyles.card}>
      <Text style={globalStyles.subtitle}>5-Day Forecast</Text>
      {forecastData.map((day, index) => (
        <View key={index} style={globalStyles.forecastItem}>
          <View style={{ flex: 1 }}>
            <Text style={globalStyles.text}>{formatDate(day.date)}</Text>
            <Text style={[globalStyles.text, { fontSize: 14, color: '#666' }]}>
              {day.description}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: 24, marginRight: 8 }}>
              {WEATHER_CONDITIONS[day.icon]?.icon || '🌈'}
            </Text>
            <Text style={[globalStyles.text, { fontWeight: '600' }]}>
              {day.temp}°C
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
};

export default ForecastList;