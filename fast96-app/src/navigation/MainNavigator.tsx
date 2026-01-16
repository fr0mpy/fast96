import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';
import { useTheme } from '../theme';
import { Text } from '../components';

// Import tab navigators
import FastNavigator from './FastNavigator';
import TrackNavigator from './TrackNavigator';
import ChatNavigator from './ChatNavigator';
import RefeedNavigator from './RefeedNavigator';
import SettingsNavigator from './SettingsNavigator';

type MainTabParamList = {
  FastTab: undefined;
  TrackTab: undefined;
  ChatTab: undefined;
  RefeedTab: undefined;
  SettingsTab: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

// Simple text-only tab label (no icons per design philosophy)
function TabLabel({ label, focused }: { label: string; focused: boolean }) {
  return (
    <Text
      variant="caption"
      color={focused ? 'primary' : 'secondary'}
      style={{ fontWeight: focused ? '600' : '400' }}
    >
      {label}
    </Text>
  );
}

export default function MainNavigator() {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          paddingTop: theme.spacing.sm,
          paddingBottom: theme.spacing.md,
          height: 60,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="FastTab"
        component={FastNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabLabel label="Fast" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="TrackTab"
        component={TrackNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabLabel label="Track" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="ChatTab"
        component={ChatNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabLabel label="Chat" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="RefeedTab"
        component={RefeedNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabLabel label="Refeed" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabLabel label="Settings" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}
