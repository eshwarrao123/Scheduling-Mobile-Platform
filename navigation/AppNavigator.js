import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import AppointmentScreen from '../screens/AppointmentScreen';
import ProviderDetailsScreen from '../screens/ProviderDetailsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <Stack.Navigator initialRouteName="Login">
            {/* Auth Screens */}
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />

            {/* App Screens */}
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Appointment" component={AppointmentScreen} />
            <Stack.Screen
                name="ProviderDetails"
                component={ProviderDetailsScreen}
                options={{ title: 'Provider Details' }}
            />
        </Stack.Navigator>
    );
}
