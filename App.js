import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import { NotesProvider } from './context/NotesContext';

import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import EditorScreen from './screens/EditorScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NotesProvider>
      <NavigationContainer>
        <StatusBar style="dark" />

        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
            contentStyle: {
              backgroundColor: '#F7F4EF',
            },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
          />

          <Stack.Screen
            name="Detail"
            component={DetailScreen}
          />

          <Stack.Screen
            name="Editor"
            component={EditorScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </NotesProvider>
  );
}