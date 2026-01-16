import React from 'react';
import { View, StyleSheet, ScrollView, Pressable, Alert, Linking } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from '../../theme';
import { Text, Card, Button } from '../../components';
import { AI_PROMPTS, AI_DEEP_LINKS } from '../../constants';
import { MESSAGES } from '../../constants';

export default function AIPromptsScreen() {
  const { theme } = useTheme();

  const handleCopyPrompt = async (prompt: string, title: string) => {
    await Clipboard.setStringAsync(prompt);
    Alert.alert(MESSAGES.success.copied, `"${title}" prompt copied to clipboard.`);
  };

  const handleOpenAI = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Cannot open this URL');
      }
    } catch {
      Alert.alert('Error', 'Could not open link');
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: theme.spacing.lg,
    },
    title: {
      marginBottom: theme.spacing.sm,
    },
    subtitle: {
      marginBottom: theme.spacing.lg,
    },
    promptCard: {
      marginBottom: theme.spacing.md,
    },
    promptTitle: {
      marginBottom: theme.spacing.xs,
    },
    aiLinks: {
      marginTop: theme.spacing.xl,
      marginBottom: theme.spacing.lg,
    },
    aiLinksTitle: {
      marginBottom: theme.spacing.md,
    },
    linkRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    linkButton: {
      flex: 1,
      marginHorizontal: theme.spacing.xs,
    },
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text variant="title" style={styles.title}>
          AI Prompts
        </Text>
        <Text variant="body" color="secondary" style={styles.subtitle}>
          Tap to copy, then paste into your favorite AI assistant.
        </Text>

        {AI_PROMPTS.map((prompt) => (
          <Pressable
            key={prompt.id}
            onPress={() => handleCopyPrompt(prompt.prompt, prompt.title)}
          >
            <Card style={styles.promptCard}>
              <Text variant="subtitle" style={styles.promptTitle}>
                {prompt.title}
              </Text>
              <Text variant="caption" color="tertiary">
                {prompt.category} • Tap to copy
              </Text>
            </Card>
          </Pressable>
        ))}

        <View style={styles.aiLinks}>
          <Text variant="subtitle" style={styles.aiLinksTitle}>
            Open AI Assistant
          </Text>
          <View style={styles.linkRow}>
            <Button
              title="Claude"
              onPress={() => handleOpenAI(AI_DEEP_LINKS.claude)}
              variant="subtle"
              style={styles.linkButton}
            />
            <Button
              title="ChatGPT"
              onPress={() => handleOpenAI(AI_DEEP_LINKS.chatgpt)}
              variant="subtle"
              style={styles.linkButton}
            />
            <Button
              title="Gemini"
              onPress={() => handleOpenAI(AI_DEEP_LINKS.gemini)}
              variant="subtle"
              style={styles.linkButton}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
