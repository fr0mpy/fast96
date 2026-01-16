import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '../theme';
import { RefeedStackParamList } from '../types';
import { RefeedPlannerScreen, RefeedMealScreen } from '../screens/refeed';

const Stack = createNativeStackNavigator<RefeedStackParamList>();

export default function RefeedNavigator() {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: theme.colors.background,
        },
      }}
    >
      <Stack.Screen name="RefeedPlanner" component={RefeedPlannerScreen} />
      <Stack.Screen name="RefeedMeal" component={RefeedMealScreen} />
    </Stack.Navigator>
  );
}
