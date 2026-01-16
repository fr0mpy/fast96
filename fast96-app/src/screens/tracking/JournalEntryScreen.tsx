import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { Text, Button, Input } from '../../components';
import { TrackStackParamList } from '../../types';
import { MESSAGES } from '../../constants';
import { useJournalStore } from '../../store/journalStore';
import { useFastStore } from '../../store/fastStore';
import { useAuthStore } from '../../store/authStore';

type JournalEntryScreenProps = {
  navigation: NativeStackNavigationProp<TrackStackParamList, 'JournalEntry'>;
};

export default function JournalEntryScreen({ navigation }: JournalEntryScreenProps) {
  const { theme } = useTheme();
  const { user } = useAuthStore();
  const { currentFast } = useFastStore();
  const { addEntry } = useJournalStore();
  const [content, setContent] = useState('');

  const handleSave = () => {
    if (!content.trim()) {
      Alert.alert(MESSAGES.errors.requiredField, 'Please write something before saving.');
      return;
    }

    if (!user || !currentFast) {
      Alert.alert(MESSAGES.errors.genericError, 'You need an active fast to add journal entries.');
      return;
    }

    addEntry({
      fastId: currentFast.id,
      userId: user.id,
      content: content.trim(),
      fastStartTime: currentFast.startTime,
    });

    navigation.goBack();
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: theme.spacing.lg,
      flex: 1,
    },
    title: {
      marginBottom: theme.spacing.lg,
    },
    button: {
      marginTop: theme.spacing.lg,
    },
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text variant="title" style={styles.title}>
          New Entry
        </Text>

        <Input
          label="How are you feeling?"
          placeholder={MESSAGES.tracking.journalPlaceholder}
          value={content}
          onChangeText={setContent}
          multiline
          numberOfLines={10}
        />

        <Button
          title="Save Entry"
          onPress={handleSave}
          variant="primary"
          style={styles.button}
          disabled={!content.trim()}
        />
      </View>
    </ScrollView>
  );
}
