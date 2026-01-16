import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { Text, Button, Card } from '../../components';
import { FastStackParamList } from '../../types';
import { MESSAGES } from '../../constants';
import { APP_CONFIG } from '../../config';
import { useFastStore } from '../../store/fastStore';
import {
  formatTimeRemaining,
  getCurrentDay,
  getHoursElapsed,
  getProgress,
  getTimeRemaining,
} from '../../utils/time';

type ActiveFastScreenProps = {
  navigation: NativeStackNavigationProp<FastStackParamList, 'ActiveFast'>;
};

export default function ActiveFastScreen({ navigation }: ActiveFastScreenProps) {
  const { theme } = useTheme();
  const { currentFast } = useFastStore();
  const [timeDisplay, setTimeDisplay] = useState('00:00:00');
  const [fastData, setFastData] = useState({
    day: 1,
    hoursElapsed: 0,
    progress: 0,
  });

  const updateTimer = useCallback(() => {
    if (!currentFast) return;

    const { isComplete } = getTimeRemaining(currentFast.startTime);

    if (isComplete) {
      navigation.replace('Completed', { fastId: currentFast.id });
      return;
    }

    setTimeDisplay(formatTimeRemaining(currentFast.startTime));
    setFastData({
      day: getCurrentDay(currentFast.startTime),
      hoursElapsed: Math.floor(getHoursElapsed(currentFast.startTime)),
      progress: getProgress(currentFast.startTime),
    });
  }, [currentFast, navigation]);

  useEffect(() => {
    if (!currentFast) {
      navigation.replace('StartFast');
      return;
    }

    updateTimer();
    const interval = setInterval(updateTimer, APP_CONFIG.TIMERS.TIMER_UPDATE_INTERVAL);
    return () => clearInterval(interval);
  }, [currentFast, updateTimer, navigation]);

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
    dayText: {
      marginBottom: theme.spacing.sm,
    },
    timer: {
      marginBottom: theme.spacing.xl,
      alignItems: 'center',
    },
    timerText: {
      fontSize: theme.typography.sizes.xxl * 1.5,
      fontWeight: theme.typography.weights.semibold,
      color: theme.colors.text,
      fontVariant: ['tabular-nums'],
    },
    progressContainer: {
      height: 4,
      backgroundColor: theme.colors.border,
      borderRadius: theme.radii.full,
      marginBottom: theme.spacing.xl,
      overflow: 'hidden',
    },
    progressBar: {
      height: '100%',
      backgroundColor: theme.colors.primary,
      borderRadius: theme.radii.full,
    },
    actions: {
      marginTop: 'auto',
    },
    infoCard: {
      marginBottom: theme.spacing.md,
    },
    button: {
      marginBottom: theme.spacing.md,
    },
  });

  if (!currentFast) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="subtitle" color="secondary" style={styles.dayText}>
          {MESSAGES.fast.dayPrefix} {fastData.day} of {APP_CONFIG.FASTING.DAYS_IN_FAST}
        </Text>
        <Text variant="caption" color="tertiary">
          {fastData.hoursElapsed} {MESSAGES.fast.hoursSuffix} elapsed
        </Text>
      </View>

      <View style={styles.timer}>
        <Text style={styles.timerText}>{timeDisplay}</Text>
        <Text variant="caption" color="tertiary">remaining</Text>
      </View>

      <View style={styles.progressContainer}>
        <View
          style={[
            styles.progressBar,
            { width: `${fastData.progress * 100}%` },
          ]}
        />
      </View>

      <Card
        style={styles.infoCard}
        onTouchEnd={() => navigation.navigate('DayInfo', { day: fastData.day })}
      >
        <Text variant="label" color="secondary">
          What&apos;s happening today?
        </Text>
        <Text variant="body">
          Tap to learn about Day {fastData.day}
        </Text>
      </Card>

      <View style={styles.actions}>
        <Button
          title={MESSAGES.fast.breakButton}
          onPress={() => navigation.navigate('BreakFast')}
          variant="subtle"
          style={styles.button}
        />
      </View>
    </View>
  );
}
