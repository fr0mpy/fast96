import React, { useState } from 'react';
import { View, StyleSheet, Switch } from 'react-native';
import { useTheme } from '../../theme';
import { Text, Card } from '../../components';
import { MESSAGES } from '../../constants';

export default function NotificationsScreen() {
  const { theme } = useTheme();
  const [milestoneAlerts, setMilestoneAlerts] = useState(true);
  const [encouragement, setEncouragement] = useState(true);
  const [refeedReminders, setRefeedReminders] = useState(true);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: theme.spacing.lg,
    },
    title: {
      marginBottom: theme.spacing.lg,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: theme.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
  });

  const renderSwitch = (
    label: string,
    value: boolean,
    onValueChange: (value: boolean) => void
  ) => (
    <View style={styles.row}>
      <Text variant="body">{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: theme.colors.border,
          true: theme.colors.primarySubtle,
        }}
        thumbColor={value ? theme.colors.primary : theme.colors.surface}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text variant="title" style={styles.title}>
        {MESSAGES.settings.notificationsTitle}
      </Text>

      <Card padding="md">
        {renderSwitch(
          MESSAGES.settings.milestoneAlerts,
          milestoneAlerts,
          setMilestoneAlerts
        )}
        {renderSwitch(
          MESSAGES.settings.encouragementMessages,
          encouragement,
          setEncouragement
        )}
        {renderSwitch(
          MESSAGES.settings.refeedReminders,
          refeedReminders,
          setRefeedReminders
        )}
      </Card>
    </View>
  );
}
