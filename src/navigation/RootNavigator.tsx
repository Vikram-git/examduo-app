import React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import PracticeScreen from '../screens/PracticeScreen';
import PlaceholderScreen from '../screens/PlaceholderScreen';
import { colors } from '../theme';

export type RootStackParamList = {
  Tabs: undefined;
  Practice: { url: string; title?: string };
};

export type TabParamList = {
  Home: undefined;
  'My Courses': undefined;
  Scoreboard: undefined;
  Community: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const icons: Record<string, [keyof typeof Ionicons.glyphMap, keyof typeof Ionicons.glyphMap]> = {
  Home: ['home-outline', 'home'],
  'My Courses': ['document-text-outline', 'document-text'],
  Scoreboard: ['trophy-outline', 'trophy'],
  Community: ['people-outline', 'people'],
  Profile: ['person-outline', 'person'],
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#777',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarStyle: {
          position: 'absolute',
          left: 12,
          right: 12,
          bottom: 12,
          height: 72,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: '#fff',
          elevation: 4,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarIcon: ({ focused, color }) => (
          <View
            style={
              focused
                ? { backgroundColor: colors.primaryLight, borderRadius: 10, padding: 8 }
                : { padding: 8 }
            }
          >
            <Ionicons name={icons[route.name][focused ? 1 : 0]} size={22} color={color} />
          </View>
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="My Courses" component={PlaceholderScreen} />
      <Tab.Screen name="Scoreboard" component={PlaceholderScreen} />
      <Tab.Screen name="Community" component={PlaceholderScreen} />
      <Tab.Screen name="Profile" component={PlaceholderScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={Tabs} />
        <Stack.Screen
          name="Practice"
          component={PracticeScreen}
          options={{ animation: 'slide_from_right' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
