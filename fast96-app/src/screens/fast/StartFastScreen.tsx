import React, { useState } from 'react';
import { View, StyleSheet, Switch, ScrollView, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { Text, Button, Input, Card } from '../../components';
import { FastStackParamList } from '../../types';
import { MESSAGES } from '../../constants';
import { APP_CONFIG } from '../../config';
import { useFastStore } from '../../store/fastStore';
import { useAuthStore } from '../../store/authStore';
import { createFast } from '../../services/supabase';

type StartFastScreenProps = {
  navigation: NativeStackNavigationProp<FastStackParamList, 'StartFast'>;
};

export default function StartFastScreen({ navigation }: StartFastScreenProps) {
  const { theme } = useTheme();
  const { user } = useAuthStore();
  const { setCurrentFast, setLoading, setError, isLoading } = useFastStore();

  const [motivation, setMotivation] = useState('');
  const [isPublic, setIsPublic] = useState(false);

  const handleStartFast = async () => {
    if (!user) {
      Alert.alert(MESSAGES.errors.genericError, 'Please sign in to start a fast.');
      return;
    }

    setLoading(true);

    try {
      const fast = await createFast({
        userId: user.id,
        motivation: motivation.trim(),
        isPublic,
      });

      setCurrentFast(fast);
      navigation.navigate('ActiveFast');
    } catch (err) {
      const message = err instanceof Error ? err.message : MESSAGES.errors.genericError;
      setError(message);
      Alert.alert(MESSAGES.errors.genericError, message);
    }
  };

  const milestones = APP_CONFIG.FASTING.MILESTONE_HOURS;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: theme.spacing.lg,
    },
    title: {
      marginBottom: theme.spacing.lg,
    },
    card: {
      marginBottom: theme.spacing.lg,
    },
    switchRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: theme.spacing.sm,
    },
    button: {
      marginTop: theme.spacing.lg,
    },
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text variant="title" style={styles.title}>
          {MESSAGES.fast.startTitle}
        </Text>

        <Card style={styles.card}>
          <Text variant="subtitle" style={{ marginBottom: theme.spacing.md }}>
            {APP_CONFIG.FASTING.TARGET_HOURS} Hours
          </Text>
          <Text variant="body" color="secondary">
            {APP_CONFIG.FASTING.DAYS_IN_FAST} days of fasting with milestone alerts at{' '}
            {milestones.slice(0, -1).join(', ')}, and {milestones[milestones.length - 1]} hours.
          </Text>
        </Card>

        <Input
          label={MESSAGES.fast.motivationLabel}
          placeholder={MESSAGES.fast.motivationPlaceholder}
          value={motivation}
          onChangeText={setMotivation}
          multiline
          numberOfLines={4}
        />

        <View style={styles.switchRow}>
          <Text variant="body">{MESSAGES.fast.publicToggle}</Text>
          <Switch
            value={isPublic}
            onValueChange={setIsPublic}
            trackColor={{
              false: theme.colors.border,
              true: theme.colors.primarySubtle,
            }}
            thumbColor={isPublic ? theme.colors.primary : theme.colors.surface}
          />
        </View>

        <Text variant="caption" color="tertiary">
          {isPublic
            ? 'Your motivation will be visible in the community chat.'
            : 'Your motivation will remain private.'}
        </Text>

        <Button
          title={isLoading ? 'Starting...' : MESSAGES.fast.startButton}
          onPress={handleStartFast}
          variant="primary"
          style={styles.button}
          disabled={isLoading}
        />
      </View>
    </ScrollView>
  );
}
