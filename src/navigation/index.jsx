import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screen/HomeScreen';
import ContactScreen from '../screen/ContactScreen';
import Ionicons from "@expo/vector-icons/Ionicons"
import { EnvelopeIcon, ArrowTrendingUpIcon, HomeIcon, VideoCameraIcon, PlayIcon } from "react-native-heroicons/outline";
import TrendScreen from '../screen/TrendScreen';
import HomeStackScreen from './HomeStackScreen';
import VideoScreen from '../screen/VideoScreen';
import VideoStackScreen from './VideoStackScreen';

const AppNavigator = () => {
    const Tab = createBottomTabNavigator();
  return (
    <NavigationContainer>
        <Tab.Navigator screenOptions={{

            tabBarShowLabel:true,
            tabBarActiveBackgroundColor:"#fee2e2",
        }}>
            <Tab.Screen
                    name="Home"
                    component={HomeStackScreen} 
                    options={{
                        tabBarIcon: () => <HomeIcon color="#ac0000" />,
                        headerShown: false, 
                        tabBarActiveTintColor:"#ac0000",
                        tabBarInactiveTintColor : "#ac0000"
                    }}
                    
                />
            <Tab.Screen name="Trend" component={TrendScreen} options={
                {
                    tabBarLabel: "Tendance",
                    tabBarIcon : () => <ArrowTrendingUpIcon   color="#ac0000" />,
                    headerShown: false,
                    tabBarActiveTintColor:"#ac0000",
                    tabBarInactiveTintColor : "#ac0000"
                }
            } />
            {/* <Tab.Screen name="Video" component={VideoScreen} options={
                {
                    tabBarLabel: "Video",
                    tabBarIcon : () => <PlayIcon   color="#ac0000" />,
                    headerShown: false,
                }
            } /> */}
            <Tab.Screen
                    name="Video"
                    component={VideoStackScreen} 
                    options={{
                        tabBarIcon: () => <PlayIcon color="#ac0000" />,
                        headerShown: false, 
                        tabBarActiveTintColor:"#ac0000",
                        tabBarInactiveTintColor : "#ac0000"
                    }}
            />
            {/* <Tab.Screen name="Contact" component={ContactScreen} options={
                {
                    tabBarLabel: "Contactez-nous",
                    tabBarIcon : () => <EnvelopeIcon   color="#ac0000" />,
                    headerShown: false,
                    tabBarActiveTintColor:"#ac0000",
                    tabBarInactiveTintColor : "#ac0000"
                }
            } /> */}
        </Tab.Navigator>
    </NavigationContainer>
  )
}

export default AppNavigator;