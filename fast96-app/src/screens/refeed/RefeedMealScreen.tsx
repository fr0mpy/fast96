import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Switch, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { Text, Button, Input } from '../../components';
import { RefeedStackParamList } from '../../types';
import { MESSAGES } from '../../constants';
import { useRefeedStore } from '../../store/refeedStore';
import { useFastStore } from '../../store/fastStore';
import { useAuthStore } from '../../store/authStore';

type RefeedMealScreenProps = {
  navigation: NativeStackNavigationProp<RefeedStackParamList, 'RefeedMeal'>;
};

export default function RefeedMealScreen({ navigation }: RefeedMealScreenProps) {
  const { theme } = useTheme();
  const { user } = useAuthStore();
  const { currentFast } = useFastStore();
  const { addMeal } = useRefeedStore();
  const [foods, setFoods] = useState('');
  const [timing, setTiming] = useState('');
  const [notes, setNotes] = useState('');
  const [isPublic, setIsPublic] = useState(false);

  const handleSave = () => {
    if (!foods.trim()) {
      Alert.alert(MESSAGES.errors.requiredField, 'Please add at least one food item.');
      return;
    }

    if (!user || !currentFast) {
      Alert.alert(MESSAGES.errors.genericError, 'You need an active fast to add refeed meals.');
      return;
    }

    addMeal({
      fastId: currentFast.id,
      userId: user.id,
      foods: foods.trim(),
      timing: timing.trim(),
      notes: notes.trim(),
      isPublic,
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
    },
    title: {
      marginBottom: theme.spacing.lg,
    },
    switchRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: theme.spacing.sm,
      marginBottom: theme.spacing.md,
    },
    button: {
      marginTop: theme.spacing.lg,
    },
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text variant="title" style={styles.title}>
          Add Refeed Meal
        </Text>

        <Input
          label={MESSAGES.refeed.foodsLabel}
          placeholder="Bone broth, soft vegetables..."
          value={foods}
          onChangeText={setFoods}
          multiline
          numberOfLines={3}
        />

        <Input
          label={MESSAGES.refeed.timingLabel}
          placeholder="4 hours after breaking fast"
          value={timing}
          onChangeText={setTiming}
        />

        <Input
          label={MESSAGES.refeed.notesLabel}
          placeholder="Small portions, chew slowly..."
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={2}
        />

        <View style={styles.switchRow}>
          <Text variant="body">{MESSAGES.refeed.publicToggle}</Text>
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

        <Button
          title="Save Meal"
          onPress={handleSave}
          variant="primary"
          style={styles.button}
          disabled={!foods.trim()}
        />
      </View>
    </ScrollView>
  );
}
