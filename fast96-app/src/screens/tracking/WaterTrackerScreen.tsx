import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../theme';
import { Text, Card, Button } from '../../components';
import { MESSAGES } from '../../constants';

export default function WaterTrackerScreen() {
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
      alignItems: 'center',
    },
    counter: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: theme.spacing.md,
    },
    count: {
      marginHorizontal: theme.spacing.xl,
    },
  });

  return (
    <View style={styles.container}>
      <Text variant="title" style={styles.title}>
        {MESSAGES.tracking.waterTitle}
      </Text>

      <Card style={styles.card}>
        <Text variant="label" color="secondary">
          {MESSAGES.tracking.waterLabel}
        </Text>
        <View style={styles.counter}>
          <Button title="-" onPress={() => {}} variant="subtle" />
          <Text variant="title" style={styles.count}>0</Text>
          <Button title="+" onPress={() => {}} variant="subtle" />
        </View>
        <Text variant="caption" color="tertiary">glasses today</Text>
      </Card>

      <Card style={styles.card}>
        <Text variant="label" color="secondary">
          {MESSAGES.tracking.electrolyteLabel}
        </Text>
        <View style={styles.counter}>
          <Button title="-" onPress={() => {}} variant="subtle" />
          <Text variant="title" style={styles.count}>0</Text>
          <Button title="+" onPress={() => {}} variant="subtle" />
        </View>
        <Text variant="caption" color="tertiary">servings today</Text>
      </Card>
    </View>
  );
}
