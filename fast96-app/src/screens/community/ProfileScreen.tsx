import React from 'react';
import { View, StyleSheet } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { useTheme } from '../../theme';
import { Text, Card } from '../../components';
import { ChatStackParamList } from '../../types';

type ProfileScreenProps = {
  route: RouteProp<ChatStackParamList, 'Profile'>;
};

export default function ProfileScreen({ route }: ProfileScreenProps) {
  const { theme } = useTheme();
  const { userId } = route.params;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: theme.spacing.lg,
    },
    header: {
      alignItems: 'center',
      marginBottom: theme.spacing.xl,
    },
    card: {
      marginBottom: theme.spacing.md,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="title">User Profile</Text>
        <Text variant="caption" color="tertiary">{userId}</Text>
      </View>

      <Card style={styles.card}>
        <Text variant="label" color="secondary">Completed Fasts</Text>
        <Text variant="title">0</Text>
      </Card>

      <Card style={styles.card}>
        <Text variant="label" color="secondary">Current Status</Text>
        <Text variant="body">Not currently fasting</Text>
      </Card>
    </View>
  );
}
