import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../../theme';
import { Text, Card } from '../../components';
import { MESSAGES } from '../../constants';
import { APP_CONFIG } from '../../config';

export default function AboutScreen() {
  const { theme } = useTheme();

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
    section: {
      marginBottom: theme.spacing.xl,
    },
    paragraph: {
      marginBottom: theme.spacing.md,
    },
    versionCard: {
      marginTop: theme.spacing.xl,
    },
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text variant="title" style={styles.title}>
          {MESSAGES.settings.aboutTitle}
        </Text>

        <View style={styles.section}>
          <Text variant="subtitle" style={{ marginBottom: theme.spacing.md }}>
            Why I Created {APP_CONFIG.NAME}
          </Text>

          <Text variant="body" color="secondary" style={styles.paragraph}>
            Extended fasting changed my life. The clarity, the discipline, the
            profound reset it offers - these are gifts that deserve better tools
            than scattered notes and calendar reminders.
          </Text>

          <Text variant="body" color="secondary" style={styles.paragraph}>
            {APP_CONFIG.NAME} exists because a simple idea - fasting for 96
            hours - is actually quite hard to do. But when supported correctly,
            it becomes profoundly beneficial.
          </Text>

          <Text variant="body" color="secondary" style={styles.paragraph}>
            This app is minimal by design. No clutter, no gamification, no
            distractions. Just the essential tools to support you through four
            transformative days.
          </Text>
        </View>

        <Card style={styles.versionCard}>
          <Text variant="label" color="secondary">Version</Text>
          <Text variant="body">{APP_CONFIG.VERSION}</Text>
        </Card>
      </View>
    </ScrollView>
  );
}
