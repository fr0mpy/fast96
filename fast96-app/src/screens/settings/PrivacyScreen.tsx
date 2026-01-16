import React, { useState } from 'react';
import { View, StyleSheet, Switch } from 'react-native';
import { useTheme } from '../../theme';
import { Text, Card } from '../../components';
import { MESSAGES } from '../../constants';

export default function PrivacyScreen() {
  const { theme } = useTheme();
  const [defaultPrivate, setDefaultPrivate] = useState(false);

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
    },
    description: {
      marginTop: theme.spacing.md,
    },
  });

  return (
    <View style={styles.container}>
      <Text variant="title" style={styles.title}>
        {MESSAGES.settings.privacyTitle}
      </Text>

      <Card>
        <View style={styles.row}>
          <Text variant="body">{MESSAGES.settings.defaultPrivacy}</Text>
          <Switch
            value={defaultPrivate}
            onValueChange={setDefaultPrivate}
            trackColor={{
              false: theme.colors.border,
              true: theme.colors.primarySubtle,
            }}
            thumbColor={defaultPrivate ? theme.colors.primary : theme.colors.surface}
          />
        </View>
        <Text variant="caption" color="tertiary" style={styles.description}>
          When enabled, your motivations and refeed plans will be private by
          default. You can still choose to share individual items.
        </Text>
      </Card>
    </View>
  );
}
