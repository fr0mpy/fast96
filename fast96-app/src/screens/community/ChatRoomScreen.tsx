import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../theme';
import { Text, Card, Input, Button } from '../../components';
import { MESSAGES } from '../../constants';

export default function ChatRoomScreen() {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      flex: 1,
      padding: theme.spacing.lg,
    },
    title: {
      marginBottom: theme.spacing.lg,
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    inputContainer: {
      padding: theme.spacing.md,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
      flexDirection: 'row',
      alignItems: 'flex-end',
    },
    input: {
      flex: 1,
      marginRight: theme.spacing.sm,
      marginBottom: 0,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text variant="title" style={styles.title}>
          {MESSAGES.chat.title}
        </Text>

        <View style={styles.emptyState}>
          <Text variant="body" color="secondary" align="center">
            {MESSAGES.chat.noMessages}
          </Text>
        </View>
      </View>

      <View style={styles.inputContainer}>
        <Input
          placeholder={MESSAGES.chat.placeholder}
          containerStyle={styles.input}
        />
        <Button
          title={MESSAGES.chat.sendButton}
          onPress={() => {}}
          variant="primary"
        />
      </View>
    </View>
  );
}
