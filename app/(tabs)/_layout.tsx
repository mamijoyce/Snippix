import { Tabs } from 'expo-router';

import Ionicons from '@expo/vector-icons/Ionicons';


export default function TabLayout() {
  return (
   <Tabs
  screenOptions={{
    tabBarActiveTintColor: '#725CAD',
    headerStyle: {
      backgroundColor: '#f4c2c2',
    },
    headerShadowVisible: false,
    headerTintColor: '#000000',
    tabBarStyle: {
      backgroundColor: '#f4c2c2',
    },
  }}
>

      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home-sharp' : 'home-sharp'} color={color} size={24} />

          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: 'About',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'information-circle' : 'information-circle-sharp'} color={color} size={24}/>
          ),
        }}
      />
        <Tabs.Screen
      name="bookmark"
        options={{
          title: 'Bookmark',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'bookmark' : 'bookmark'} color={color} size={24} />
          ),
        }}
      />
        <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'person-circle' : 'person-circle-sharp'} color={color} size={24} />
          ),
        }}
      />
    </Tabs>
  );
}
