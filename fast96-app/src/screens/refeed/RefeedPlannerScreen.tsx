import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { Text, Button, Card } from '../../components';
import { RefeedStackParamList, RefeedMeal } from '../../types';
import { MESSAGES } from '../../constants';
import { useRefeedStore } from '../../store/refeedStore';
import { useFastStore } from '../../store/fastStore';

type RefeedPlannerScreenProps = {
  navigation: NativeStackNavigationProp<RefeedStackParamList, 'RefeedPlanner'>;
};

export default function RefeedPlannerScreen({ navigation }: RefeedPlannerScreenProps) {
  const { theme } = useTheme();
  const { currentFast } = useFastStore();
  const { getMealsForFast } = useRefeedStore();

  const meals = currentFast ? getMealsForFast(currentFast.id) : [];

  const renderMeal = ({ item }: { item: RefeedMeal }) => (
    <Card style={styles.mealCard}>
      <View style={styles.mealHeader}>
        <Text variant="label" color="secondary">
          {item.timing || 'No timing set'}
        </Text>
        {item.isPublic && (
          <Text variant="caption" color="tertiary">
            Public
          </Text>
        )}
      </View>
      <Text variant="body" style={styles.foodsList}>
        {item.foods.join(', ')}
      </Text>
      {item.notes && (
        <Text variant="caption" color="tertiary" style={styles.notes}>
          {item.notes}
        </Text>
      )}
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
    mealCard: {
      marginBottom: theme.spacing.md,
    },
    mealHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.sm,
    },
    foodsList: {
      marginBottom: theme.spacing.xs,
    },
    notes: {
      marginTop: theme.spacing.xs,
      fontStyle: 'italic',
    },
    fab: {
      position: 'absolute',
      bottom: theme.spacing.lg,
      right: theme.spacing.lg,
    },
  });

  if (meals.length === 0) {
    return (
      <View style={styles.container}>
        <Text variant="title" style={styles.title}>
          {MESSAGES.refeed.title}
        </Text>

        <View style={styles.emptyState}>
          <Text variant="body" color="secondary" align="center">
            No refeed meals planned yet.
          </Text>
          <Text variant="caption" color="tertiary" align="center">
            Plan what you&apos;ll eat after your fast.
          </Text>
          <Button
            title={MESSAGES.refeed.addMeal}
            onPress={() => navigation.navigate('RefeedMeal', {})}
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
        {MESSAGES.refeed.title}
      </Text>

      <FlatList
        data={meals}
        renderItem={renderMeal}
        keyExtractor={(item) => item.id}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />

      <Button
        title={MESSAGES.refeed.addMeal}
        onPress={() => navigation.navigate('RefeedMeal', {})}
        variant="primary"
        style={styles.fab}
      />
    </View>
  );
}
