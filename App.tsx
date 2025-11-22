import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import ExerciseDetailScreen from './src/screens/ExerciseDetailScreen';
import AddExerciseScreen from './src/screens/AddExerciseScreen';
import CompletedScreen from './src/screens/CompletedScreen';
import QuotesScreen from './src/screens/QuotesScreen';
import { RootStackParamList } from './src/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} options={{ title: 'Exercise' }} />
        <Stack.Screen name="AddExercise" component={AddExerciseScreen} options={{ title: 'Add Exercise' }} />
        <Stack.Screen name="Completed" component={CompletedScreen} options={{ title: 'Completed' }} />
        <Stack.Screen name="Quotes" component={QuotesScreen} options={{ title: 'Motivation' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
