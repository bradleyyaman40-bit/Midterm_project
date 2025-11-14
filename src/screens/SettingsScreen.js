import React from 'react';
import { View, Text, ScrollView, Switch } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

const SettingsScreen = () => {
  const [notifications, setNotifications] = React.useState(true);
  const [locationAccess, setLocationAccess] = React.useState(true);
  const [celsius, setCelsius] = React.useState(true);

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Settings</Text>
      
      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Preferences</Text>
        
        <View style={[globalStyles.row, { marginVertical: 12 }]}>
          <Text style={globalStyles.text}>Notifications</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={notifications ? '#2f95dc' : '#f4f3f4'}
          />
        </View>
        
        <View style={[globalStyles.row, { marginVertical: 12 }]}>
          <Text style={globalStyles.text}>Location Access</Text>
          <Switch
            value={locationAccess}
            onValueChange={setLocationAccess}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={locationAccess ? '#2f95dc' : '#f4f3f4'}
          />
        </View>
        
        <View style={[globalStyles.row, { marginVertical: 12 }]}>
          <Text style={globalStyles.text}>Celsius (°C)</Text>
          <Switch
            value={celsius}
            onValueChange={setCelsius}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={celsius ? '#2f95dc' : '#f4f3f4'}
          />
        </View>
      </View>

      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>About</Text>
        <Text style={globalStyles.text}>
          WeatherWise Travel v1.0.0
        </Text>
        <Text style={[globalStyles.text, { marginTop: 8 }]}>
          Your intelligent weather companion for better travel planning.
        </Text>
      </View>
    </ScrollView>
  );
};

export default SettingsScreen;