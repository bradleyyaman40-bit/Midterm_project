import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import { PACKING_ITEMS } from '../utils/constants';

const PackingSuggestions = ({ destination, duration, weather }) => {
  const getPackingList = () => {
    let items = [...PACKING_ITEMS.essentials];
    
    // Add weather-specific items
    if (weather.temperature > 25) {
      items = [...items, ...PACKING_ITEMS.hot];
    } else if (weather.temperature > 15) {
      items = [...items, ...PACKING_ITEMS.warm];
    } else {
      items = [...items, ...PACKING_ITEMS.cold];
    }
    
    // Add rainy items if needed
    if (weather.condition === 'Rainy') {
      items = [...items, ...PACKING_ITEMS.rainy];
    }
    
    return [...new Set(items)]; // Remove duplicates
  };

  const packingList = getPackingList();

  return (
    <View style={globalStyles.card}>
      <Text style={globalStyles.subtitle}>Packing Suggestions</Text>
      <Text style={[globalStyles.text, { marginBottom: 12 }]}>
        For {duration} days in {destination} ({weather.temperature}°C, {weather.condition})
      </Text>
      
      <ScrollView>
        {packingList.map((item, index) => (
          <View key={index} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <Text style={{ fontSize: 20, marginRight: 8 }}>{item.split(' ')[0]}</Text>
            <Text style={globalStyles.text}>{item}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default PackingSuggestions;