import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../theme';
import { Text, Button, Card } from '../../components';
import { MESSAGES } from '../../constants';

export default function AccountScreen() {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: theme.spacing.lg,
    },
    title: {
      marginBottom: theme.spacing.lg,
    },
    card: {
      marginBottom: theme.spacing.lg,
    },
    row: {
      marginBottom: theme.spacing.md,
    },
    signOutButton: {
      marginTop: 'auto',
    },
  });

  return (
    <View style={styles.container}>
      <Text variant="title" style={styles.title}>
        {MESSAGES.settings.accountTitle}
      </Text>

      <Card style={styles.card}>
        <View style={styles.row}>
          <Text variant="label" color="secondary">Email</Text>
          <Text variant="body">user@example.com</Text>
        </View>
        <View style={styles.row}>
          <Text variant="label" color="secondary">Display Name</Text>
          <Text variant="body">User</Text>
        </View>
        <View>
          <Text variant="label" color="secondary">Completed Fasts</Text>
          <Text variant="body">0</Text>
        </View>
      </Card>

      <Button
        title={MESSAGES.auth.signOutButton}
        onPress={() => {}}
        variant="subtle"
        style={styles.signOutButton}
      />
    </View>
  );
}
