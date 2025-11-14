// Expo config removed from this file; place the JSON object in app.json or app.config.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './src/screens/HomeScreen';
import ForecastScreen from './src/screens/ForecastScreen';
import TravelPlanner from './src/screens/TravelPlanner';
import SettingsScreen from './src/screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="weatherwisetravel"
      component={HomeScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen 
      name="Forecast" 
      component={ForecastScreen}
      options={{ title: '5-Day Forecast' }}
    />
  </Stack.Navigator>
);

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            
            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Forecast') {
              iconName = focused ? 'calendar' : 'calendar-outline';
            } else if (route.name === 'Travel') {
              iconName = focused ? 'airplane' : 'airplane-outline';
            } else if (route.name === 'Settings') {
              iconName = focused ? 'settings' : 'settings-outline';
            }
            
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#2f95dc',
          tabBarInactiveTintColor: 'gray',
          headerStyle: {
            backgroundColor: '#2f95dc',
          },
          headerTintColor: 'white',
        })}
      >
        <Tab.Screen name="Home" component={HomeStack} />
        <Tab.Screen name="Forecast" component={ForecastScreen} />
        <Tab.Screen name="Travel" component={TravelPlanner} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}