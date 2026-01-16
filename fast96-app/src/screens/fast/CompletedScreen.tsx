import React from 'react';
import { View, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useTheme } from '../../theme';
import { Text, Button, Card } from '../../components';
import { FastStackParamList } from '../../types';
import { MESSAGES } from '../../constants';

type CompletedScreenProps = {
  navigation: NativeStackNavigationProp<FastStackParamList, 'Completed'>;
  route: RouteProp<FastStackParamList, 'Completed'>;
};

export default function CompletedScreen({ navigation }: CompletedScreenProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: theme.spacing.lg,
      justifyContent: 'center',
    },
    header: {
      alignItems: 'center',
      marginBottom: theme.spacing.xl,
    },
    title: {
      marginBottom: theme.spacing.md,
    },
    card: {
      marginBottom: theme.spacing.lg,
    },
    stat: {
      alignItems: 'center',
      marginBottom: theme.spacing.md,
    },
    button: {
      marginTop: theme.spacing.lg,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="title" style={styles.title}>
          {MESSAGES.fast.completedTitle}
        </Text>
        <Text variant="body" color="secondary" align="center">
          {MESSAGES.fast.completedMessage}
        </Text>
      </View>

      <Card style={styles.card}>
        <View style={styles.stat}>
          <Text variant="title">96</Text>
          <Text variant="caption" color="secondary">hours completed</Text>
        </View>
        <View style={styles.stat}>
          <Text variant="title">4</Text>
          <Text variant="caption" color="secondary">days</Text>
        </View>
      </Card>

      <Button
        title="Start New Fast"
        onPress={() => navigation.navigate('StartFast')}
        variant="primary"
        style={styles.button}
      />
    </View>
  );
}
