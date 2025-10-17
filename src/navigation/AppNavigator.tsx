import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import StartScreen from '../screens/StartScreen'
import TabNavigator from './TabNavigator'

const Stack = createNativeStackNavigator()

export default function AppNavigator() {
return(
<Stack.Navigator initialRouteName="Start" screenOptions={{ headerShown:false }}>
<Stack.Screen name="Start" component={StartScreen}/>
<Stack.Screen name="Main" component={TabNavigator}/>
</Stack.Navigator>
)
}
