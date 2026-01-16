import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { Text, Button, Card } from '../../components';
import { TrackStackParamList, JournalEntry } from '../../types';
import { MESSAGES } from '../../constants';
import { useJournalStore } from '../../store/journalStore';
import { useFastStore } from '../../store/fastStore';

type JournalScreenProps = {
  navigation: NativeStackNavigationProp<TrackStackParamList, 'Journal'>;
};

export default function JournalScreen({ navigation }: JournalScreenProps) {
  const { theme } = useTheme();
  const { currentFast } = useFastStore();
  const { getEntriesForFast } = useJournalStore();

  const entries = currentFast ? getEntriesForFast(currentFast.id) : [];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const renderEntry = ({ item }: { item: JournalEntry }) => (
    <Card style={styles.entryCard}>
      <View style={styles.entryHeader}>
        <Text variant="caption" color="tertiary">
          Hour {item.hourOfFast}
        </Text>
        <Text variant="caption" color="tertiary">
          {formatDate(item.createdAt)}
        </Text>
      </View>
      <Text variant="body" style={styles.entryContent}>
        {item.content}
      </Text>
    </Card>
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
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
    addButton: {
      marginTop: theme.spacing.lg,
    },
    list: {
      flex: 1,
    },
    entryCard: {
      marginBottom: theme.spacing.md,
    },
    entryHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.sm,
    },
    entryContent: {
      lineHeight: theme.typography.sizes.base * 1.5,
    },
    fab: {
      position: 'absolute',
      bottom: theme.spacing.lg,
      right: theme.spacing.lg,
    },
  });

  if (entries.length === 0) {
    return (
      <View style={styles.container}>
        <Text variant="title" style={styles.title}>
          {MESSAGES.tracking.journalTitle}
        </Text>

        <View style={styles.emptyState}>
          <Text variant="body" color="secondary" align="center">
            No journal entries yet.
          </Text>
          <Text variant="caption" color="tertiary" align="center">
            Document your fasting journey.
          </Text>
          <Button
            title={MESSAGES.tracking.addEntry}
            onPress={() => navigation.navigate('JournalEntry', {})}
            variant="primary"
            style={styles.addButton}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text variant="title" style={styles.title}>
        {MESSAGES.tracking.journalTitle}
      </Text>

      <FlatList
        data={entries}
        renderItem={renderEntry}
        keyExtractor={(item) => item.id}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />

      <Button
        title={MESSAGES.tracking.addEntry}
        onPress={() => navigation.navigate('JournalEntry', {})}
        variant="primary"
        style={styles.fab}
      />
    </View>
  );
}
