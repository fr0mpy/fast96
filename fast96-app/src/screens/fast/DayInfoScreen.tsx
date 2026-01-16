import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useTheme } from '../../theme';
import { Text, Card, Button } from '../../components';
import { FastStackParamList } from '../../types';
import { FAST_DAYS } from '../../constants';

type DayInfoScreenProps = {
  navigation: NativeStackNavigationProp<FastStackParamList, 'DayInfo'>;
  route: RouteProp<FastStackParamList, 'DayInfo'>;
};

export default function DayInfoScreen({ navigation, route }: DayInfoScreenProps) {
  const { theme } = useTheme();
  const { day } = route.params;

  const dayInfo = FAST_DAYS[day - 1];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: theme.spacing.lg,
    },
    header: {
      marginBottom: theme.spacing.lg,
    },
    hourRange: {
      marginTop: theme.spacing.xs,
    },
    summary: {
      marginBottom: theme.spacing.lg,
    },
    section: {
      marginBottom: theme.spacing.lg,
    },
    sectionTitle: {
      marginBottom: theme.spacing.md,
    },
    card: {
      marginBottom: theme.spacing.sm,
    },
    listItem: {
      marginBottom: theme.spacing.sm,
    },
    button: {
      marginTop: theme.spacing.lg,
    },
  });

  const renderList = (items: string[]) => (
    items.map((item, index) => (
      <Text key={index} variant="body" color="secondary" style={styles.listItem}>
        • {item}
      </Text>
    ))
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="title">
            Day {day}: {dayInfo.title}
          </Text>
          <Text variant="caption" color="tertiary" style={styles.hourRange}>
            {dayInfo.hourRange}
          </Text>
        </View>

        <Card style={styles.summary}>
          <Text variant="body">{dayInfo.summary}</Text>
        </Card>

        <View style={styles.section}>
          <Text variant="subtitle" style={styles.sectionTitle}>
            What&apos;s Happening in Your Body
          </Text>
          {renderList(dayInfo.whatsHappening)}
        </View>

        <View style={styles.section}>
          <Text variant="subtitle" style={styles.sectionTitle}>
            What to Expect
          </Text>
          {renderList(dayInfo.whatToExpect)}
        </View>

        <View style={styles.section}>
          <Text variant="subtitle" style={styles.sectionTitle}>
            Tips for Today
          </Text>
          {renderList(dayInfo.tips)}
        </View>

        <Button
          title="Back to Fast"
          onPress={() => navigation.goBack()}
          variant="subtle"
          style={styles.button}
        />
      </View>
    </ScrollView>
  );
}
