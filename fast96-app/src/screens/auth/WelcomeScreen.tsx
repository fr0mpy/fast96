import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { Text, Button } from '../../components';
import { AuthStackParamList } from '../../types';

type WelcomeScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Welcome'>;
};

export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      flex: 1,
      padding: theme.spacing.lg,
      justifyContent: 'center',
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
    buttons: {
      marginTop: theme.spacing.xl,
    },
    button: {
      marginBottom: theme.spacing.md,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text variant="title" style={styles.title}>
          Why I Created Fast96
        </Text>

        <View style={styles.section}>
          <Text variant="body" color="secondary" style={styles.paragraph}>
            Extended fasting changed my life. The clarity, the discipline, the
            profound reset it offers - these are gifts that deserve better tools
            than scattered notes and calendar reminders.
          </Text>

          <Text variant="body" color="secondary" style={styles.paragraph}>
            Fast96 exists because a simple idea - fasting for 96 hours - is
            actually quite hard to do. But when supported correctly, it becomes
            profoundly beneficial.
          </Text>

          <Text variant="body" color="secondary" style={styles.paragraph}>
            This app is minimal by design. No clutter, no gamification, no
            distractions. Just the essential tools to support you through
            four transformative days.
          </Text>
        </View>

        <View style={styles.buttons}>
          <Button
            title="Create Account"
            onPress={() => navigation.navigate('SignUp')}
            variant="primary"
            style={styles.button}
          />
          <Button
            title="I Already Have an Account"
            onPress={() => navigation.navigate('SignIn')}
            variant="subtle"
          />
        </View>
      </ScrollView>
    </View>
  );
}
