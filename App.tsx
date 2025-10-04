import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider, MD3LightTheme } from 'react-native-paper';
import { Provider as ReduxProvider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { store } from './src/store/store';
import Home from './src/screens/Home';
import SymptomChecker from './src/screens/SymptomChecker';
import DrugLookup from './src/screens/DrugLookup';
import DiseaseDatabase from './src/screens/DiseaseDatabase';
import Chatbot from './src/screens/Chatbot';
import VitalsTracker from './src/screens/VitalsTracker';
import EmergencyContacts from './src/screens/EmergencyContacts';

const Tab = createBottomTabNavigator();

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6200ee',
    primaryContainer: '#e8def8',
    secondary: '#03dac6',
    secondaryContainer: '#a4f7cf',
    surface: '#ffffff',
    surfaceVariant: '#f3f3f3',
    background: '#f5f5f5',
    error: '#ba1a1a',
    errorContainer: '#ffdad6',
    onPrimary: '#ffffff',
    onSecondary: '#000000',
    onSurface: '#1c1b1f',
    onBackground: '#1c1b1f',
    outline: '#79747e',
  },
};

const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <ReduxProvider store={store}>
        <PaperProvider theme={theme}>
          <NavigationContainer>
            <Tab.Navigator
              screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                  let iconName: string;

                  switch (route.name) {
                    case 'Home':
                      iconName = 'home';
                      break;
                    case 'Symptoms':
                      iconName = 'healing';
                      break;
                    case 'Drugs':
                      iconName = 'medication';
                      break;
                    case 'Diseases':
                      iconName = 'local-hospital';
                      break;
                    case 'AI Chat':
                      iconName = 'chat';
                      break;
                    case 'Vitals':
                      iconName = 'monitor-heart';
                      break;
                    case 'Emergency':
                      iconName = 'emergency';
                      break;
                    default:
                      iconName = 'help';
                  }

                  return <Icon name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: 'gray',
                tabBarStyle: {
                  backgroundColor: theme.colors.surface,
                  borderTopColor: theme.colors.outline,
                  borderTopWidth: 0.5,
                  paddingBottom: 5,
                  paddingTop: 5,
                  height: 60,
                },
                tabBarLabelStyle: {
                  fontSize: 11,
                  fontWeight: '500',
                },
                headerStyle: {
                  backgroundColor: theme.colors.surface,
                  elevation: 0,
                  shadowOpacity: 0,
                  borderBottomWidth: 0.5,
                  borderBottomColor: theme.colors.outline,
                },
                headerTitleStyle: {
                  color: theme.colors.onSurface,
                  fontSize: 18,
                  fontWeight: 'bold',
                },
                headerTintColor: theme.colors.primary,
              })}
            >
              <Tab.Screen 
                name="Home" 
                component={Home}
                options={{
                  title: 'MediAssist AI',
                  tabBarLabel: 'Home',
                }}
              />
              <Tab.Screen 
                name="Symptoms" 
                component={SymptomChecker}
                options={{
                  title: 'Symptom Checker',
                  tabBarLabel: 'Symptoms',
                }}
              />
              <Tab.Screen 
                name="Drugs" 
                component={DrugLookup}
                options={{
                  title: 'Drug Information',
                  tabBarLabel: 'Drugs',
                }}
              />
              <Tab.Screen 
                name="Diseases" 
                component={DiseaseDatabase}
                options={{
                  title: 'Disease Database',
                  tabBarLabel: 'Diseases',
                }}
              />
              <Tab.Screen 
                name="AI Chat" 
                component={Chatbot}
                options={{
                  title: 'AI Health Assistant',
                  tabBarLabel: 'AI Chat',
                }}
              />
              <Tab.Screen 
                name="Vitals" 
                component={VitalsTracker}
                options={{
                  title: 'Vitals Tracker',
                  tabBarLabel: 'Vitals',
                }}
              />
              <Tab.Screen 
                name="Emergency" 
                component={EmergencyContacts}
                options={{
                  title: 'Emergency Contacts',
                  tabBarLabel: 'Emergency',
                }}
              />
            </Tab.Navigator>
          </NavigationContainer>
        </PaperProvider>
      </ReduxProvider>
    </SafeAreaProvider>
  );
};

export default App;
