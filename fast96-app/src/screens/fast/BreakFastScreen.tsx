import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { Text, Button, Input, Card } from '../../components';
import { FastStackParamList } from '../../types';
import { MESSAGES } from '../../constants';
import { APP_CONFIG } from '../../config';
import { useFastStore } from '../../store/fastStore';
import { breakFast, completeFast } from '../../services/supabase';
import {
  formatHoursElapsed,
  getCurrentDay,
  getHoursElapsed,
  getTimeRemaining,
} from '../../utils/time';

type BreakFastScreenProps = {
  navigation: NativeStackNavigationProp<FastStackParamList, 'BreakFast'>;
};

export default function BreakFastScreen({ navigation }: BreakFastScreenProps) {
  const { theme } = useTheme();
  const { currentFast, setCurrentFast, addToHistory, clearFast, isLoading, setLoading, setError } = useFastStore();
  const [note, setNote] = useState('');

  const handleBreakFast = async () => {
    if (!currentFast) return;

    setLoading(true);

    try {
      const { isComplete } = getTimeRemaining(currentFast.startTime);

      // Use completeFast if 96 hours have passed, otherwise breakFast
      const endFast = isComplete ? completeFast : breakFast;
      const endedFast = await endFast(currentFast.id, note.trim() || undefined);

      addToHistory(endedFast);
      clearFast();
      navigation.navigate('Completed', { fastId: endedFast.id });
    } catch (err) {
      const message = err instanceof Error ? err.message : MESSAGES.errors.genericError;
      setError(message);
      Alert.alert(MESSAGES.errors.genericError, message);
    }
  };

  // Calculate current progress
  const hoursElapsed = currentFast ? formatHoursElapsed(currentFast.startTime) : '0 hours';
  const day = currentFast ? getCurrentDay(currentFast.startTime) : 1;
  const hoursNumber = currentFast ? Math.floor(getHoursElapsed(currentFast.startTime)) : 0;
  const isEarlyEnd = hoursNumber < APP_CONFIG.FASTING.TARGET_HOURS;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: theme.spacing.lg,
    },
    title: {
      marginBottom: theme.spacing.md,
    },
    card: {
      marginBottom: theme.spacing.lg,
    },
    button: {
      marginTop: theme.spacing.lg,
    },
    cancelButton: {
      marginTop: theme.spacing.md,
    },
  });

  if (!currentFast) {
    return null;
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text variant="title" style={styles.title}>
          {isEarlyEnd ? 'End Your Fast?' : MESSAGES.fast.completedTitle}
        </Text>

        <Text variant="body" color="secondary" style={{ marginBottom: theme.spacing.lg }}>
          {isEarlyEnd
            ? "It's okay to end your fast early. Your progress is still valuable."
            : MESSAGES.fast.completedMessage}
        </Text>

        <Card style={styles.card}>
          <Text variant="label" color="secondary" style={{ marginBottom: theme.spacing.sm }}>
            Current Progress
          </Text>
          <Text variant="subtitle">
            {hoursElapsed} completed
          </Text>
          <Text variant="caption" color="tertiary">
            Day {day} of {APP_CONFIG.FASTING.DAYS_IN_FAST}
          </Text>
        </Card>

        <Input
          label="Reflection (optional)"
          placeholder="How are you feeling? Why are you ending early?"
          value={note}
          onChangeText={setNote}
          multiline
          numberOfLines={4}
        />

        <Button
          title={isLoading ? 'Ending...' : 'End Fast'}
          onPress={handleBreakFast}
          variant="primary"
          style={styles.button}
          disabled={isLoading}
        />

        <Button
          title="Continue Fasting"
          onPress={() => navigation.goBack()}
          variant="subtle"
          style={styles.cancelButton}
          disabled={isLoading}
        />
      </View>
    </ScrollView>
  );
}
