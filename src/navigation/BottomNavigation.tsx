import React from 'react'
import Home from '../features/home/screens/Home'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Connections from '../features/connections/screen/Connections'
import ConnectRequests from '../features/requests/screen/ConnectRequests';

const Tab = createBottomTabNavigator();

const BottomTabNavigation = () => {
    return (
        <Tab.Navigator screenOptions={{
            headerShown: false
        }}>
            <Tab.Screen name='Home' component={Home} />
            <Tab.Screen name='Connections' component={Connections} />
            <Tab.Screen name='Requests' component={ConnectRequests} />
        </Tab.Navigator>
    )
}

export default BottomTabNavigation