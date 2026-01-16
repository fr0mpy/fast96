import React from 'react';
import { View, StyleSheet, Pressable, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { Text, Card, Button } from '../../components';
import { SettingsStackParamList } from '../../types';
import { MESSAGES } from '../../constants';
import { signOut } from '../../services/supabase';
import { useAuthStore } from '../../store/authStore';

type SettingsScreenProps = {
  navigation: NativeStackNavigationProp<SettingsStackParamList, 'Settings'>;
};

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  const { theme } = useTheme();
  const authSignOut = useAuthStore((state) => state.signOut);

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            const { error } = await signOut();
            if (error) {
              Alert.alert(MESSAGES.errors.genericError, error);
            } else {
              authSignOut();
            }
          },
        },
      ]
    );
  };

  const menuItems = [
    { title: MESSAGES.settings.accountTitle, route: 'Account' as const },
    { title: MESSAGES.settings.notificationsTitle, route: 'Notifications' as const },
    { title: MESSAGES.settings.privacyTitle, route: 'Privacy' as const },
    { title: 'AI Prompts', route: 'AIPrompts' as const },
    { title: MESSAGES.settings.aboutTitle, route: 'About' as const },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: theme.spacing.lg,
    },
    title: {
      marginBottom: theme.spacing.lg,
    },
    menuItem: {
      paddingVertical: theme.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    signOutButton: {
      marginTop: theme.spacing.xl,
    },
  });

  return (
    <View style={styles.container}>
      <Text variant="title" style={styles.title}>
        {MESSAGES.settings.title}
      </Text>

      <Card padding="none">
        {menuItems.map((item, index) => (
          <Pressable
            key={item.route}
            style={[
              styles.menuItem,
              index === menuItems.length - 1 && { borderBottomWidth: 0 },
            ]}
            onPress={() => navigation.navigate(item.route)}
          >
            <Text variant="body">{item.title}</Text>
          </Pressable>
        ))}
      </Card>

      <Button
        title="Sign Out"
        onPress={handleSignOut}
        variant="subtle"
        style={styles.signOutButton}
      />
    </View>
  );
}
