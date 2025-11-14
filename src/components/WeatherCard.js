import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import { WEATHER_CONDITIONS } from '../utils/constants';

const WeatherCard = ({ weather, onViewForecast }) => {
  const getWeatherEmoji = (icon) => {
    return WEATHER_CONDITIONS[icon]?.icon || '🌈';
  };

  return (
    <View style={globalStyles.card}>
      <View style={[globalStyles.row, { marginBottom: 16 }]}>
        <Text style={globalStyles.title}>{weather.city}</Text>
        <Text style={{ fontSize: 32 }}>
          {getWeatherEmoji(weather.icon)}
        </Text>
      </View>

      <View style={[globalStyles.row, { marginBottom: 12 }]}>
        <Text style={{ fontSize: 48, fontWeight: 'bold' }}>
          {weather.temperature}°C
        </Text>
        <View>
          <Text style={globalStyles.text}>
            💨 {weather.windSpeed} m/s
          </Text>
          <Text style={globalStyles.text}>
            💧 {weather.humidity}%
          </Text>
        </View>
      </View>

      <Text style={[globalStyles.text, { 
        textTransform: 'capitalize',
        marginBottom: 16 
      }]}>
        {weather.description}
      </Text>

      {onViewForecast && (
        <TouchableOpacity 
          style={globalStyles.button}
          onPress={onViewForecast}
        >
          <Text style={globalStyles.buttonText}>View 5-Day Forecast</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default WeatherCard;