import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { Text, Button, Input } from '../../components';
import { AuthStackParamList } from '../../types';
import { MESSAGES } from '../../constants';
import { validateEmail, validatePassword, validateDisplayName } from '../../utils';
import { signUp } from '../../services/supabase';
import { useAuthStore } from '../../store/authStore';

type SignUpScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'SignUp'>;
};

export default function SignUpScreen({ navigation }: SignUpScreenProps) {
  const { theme } = useTheme();
  const setUser = useAuthStore((state) => state.setUser);
  const setError = useAuthStore((state) => state.setError);

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{
    displayName?: string;
    email?: string;
    password?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async () => {
    console.log('SignUp: Starting validation...');
    const nameValidation = validateDisplayName(displayName);
    const emailValidation = validateEmail(email);
    const passwordValidation = validatePassword(password);

    const newErrors: typeof errors = {};
    if (!nameValidation.isValid) newErrors.displayName = nameValidation.error;
    if (!emailValidation.isValid) newErrors.email = emailValidation.error;
    if (!passwordValidation.isValid) newErrors.password = passwordValidation.error;

    if (Object.keys(newErrors).length > 0) {
      console.log('SignUp: Validation failed', newErrors);
      setErrors(newErrors);
      return;
    }

    console.log('SignUp: Validation passed, calling Supabase...');
    setErrors({});
    setIsLoading(true);

    try {
      const { user, error } = await signUp(email, password, displayName);
      console.log('SignUp: Response received', { user: !!user, error });

      setIsLoading(false);

      if (error) {
        console.log('SignUp: Error from Supabase:', error);
        setError(error);
        Alert.alert(MESSAGES.errors.genericError, error);
        return;
      }

      if (user) {
        console.log('SignUp: Success, setting user');
        setUser(user);
      }
    } catch (e) {
      console.log('SignUp: Caught exception:', e);
      setIsLoading(false);
      Alert.alert(MESSAGES.errors.genericError, 'An unexpected error occurred');
    }
  };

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
      marginBottom: theme.spacing.xl,
    },
    form: {
      marginBottom: theme.spacing.xl,
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    footerLink: {
      marginLeft: theme.spacing.xs,
    },
  });

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        <Text variant="title" style={styles.title}>
          {MESSAGES.auth.signUpTitle}
        </Text>

        <View style={styles.form}>
          <Input
            label="Display Name"
            placeholder={MESSAGES.auth.displayNamePlaceholder}
            value={displayName}
            onChangeText={setDisplayName}
            error={errors.displayName}
            autoCapitalize="words"
            autoCorrect={false}
          />

          <Input
            label="Email"
            placeholder={MESSAGES.auth.emailPlaceholder}
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Input
            label="Password"
            placeholder={MESSAGES.auth.passwordPlaceholder}
            value={password}
            onChangeText={setPassword}
            error={errors.password}
            secureTextEntry
            autoCapitalize="none"
          />

          <Button
            title={isLoading ? 'Creating...' : MESSAGES.auth.signUpButton}
            onPress={handleSignUp}
            variant="primary"
          />
        </View>

        <View style={styles.footer}>
          <Text variant="body" color="secondary">
            {MESSAGES.auth.haveAccount}
          </Text>
          <Button
            title="Sign In"
            onPress={() => navigation.navigate('SignIn')}
            variant="subtle"
            style={styles.footerLink}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
