import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../screens/HomeScreen';
import { SymptomCheckerScreen } from '../screens/SymptomCheckerScreen';
import { DrugLookupScreen } from '../screens/DrugLookupScreen';
import { ChatbotScreen } from '../screens/ChatbotScreen';
import { VitalsScreen } from '../screens/VitalsScreen';
import { colors } from '../utils/colors';

const Tab = createBottomTabNavigator();

export const BottomTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        headerStyle: {
          backgroundColor: colors.surface,
        },
        headerTintColor: colors.text,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: 'Home', tabBarIcon: () => '🏠' }}
      />
      <Tab.Screen
        name="SymptomChecker"
        component={SymptomCheckerScreen}
        options={{ title: 'Symptoms', tabBarLabel: 'Symptoms', tabBarIcon: () => '🩺' }}
      />
      <Tab.Screen
        name="DrugLookup"
        component={DrugLookupScreen}
        options={{ title: 'Drug Lookup', tabBarLabel: 'Drugs', tabBarIcon: () => '💊' }}
      />
      <Tab.Screen
        name="Chatbot"
        component={ChatbotScreen}
        options={{ title: 'AI Assistant', tabBarLabel: 'Chat', tabBarIcon: () => '🤖' }}
      />
      <Tab.Screen
        name="Vitals"
        component={VitalsScreen}
        options={{ title: 'Vitals', tabBarLabel: 'Vitals', tabBarIcon: () => '❤️' }}
      />
    </Tab.Navigator>
  );
};
