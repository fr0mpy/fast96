import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '../theme';
import { FastStackParamList } from '../types';
import {
  StartFastScreen,
  ActiveFastScreen,
  BreakFastScreen,
  CompletedScreen,
  DayInfoScreen,
} from '../screens/fast';

const Stack = createNativeStackNavigator<FastStackParamList>();

export default function FastNavigator() {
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
      <Stack.Screen name="StartFast" component={StartFastScreen} />
      <Stack.Screen name="ActiveFast" component={ActiveFastScreen} />
      <Stack.Screen name="BreakFast" component={BreakFastScreen} />
      <Stack.Screen name="Completed" component={CompletedScreen} />
      <Stack.Screen name="DayInfo" component={DayInfoScreen} />
    </Stack.Navigator>
  );
}
