import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { Text, Button, Input } from '../../components';
import { AuthStackParamList } from '../../types';
import { MESSAGES } from '../../constants';
import { validateEmail, validatePassword } from '../../utils';
import { signIn } from '../../services/supabase';
import { useAuthStore } from '../../store/authStore';

type SignInScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'SignIn'>;
};

export default function SignInScreen({ navigation }: SignInScreenProps) {
  const { theme } = useTheme();
  const setUser = useAuthStore((state) => state.setUser);
  const setError = useAuthStore((state) => state.setError);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    const emailValidation = validateEmail(email);
    const passwordValidation = validatePassword(password);

    const newErrors: typeof errors = {};
    if (!emailValidation.isValid) newErrors.email = emailValidation.error;
    if (!passwordValidation.isValid) newErrors.password = passwordValidation.error;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    const { user, error } = await signIn(email, password);

    setIsLoading(false);

    if (error) {
      setError(error);
      Alert.alert(MESSAGES.errors.genericError, error);
      return;
    }

    if (user) {
      setUser(user);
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
          {MESSAGES.auth.signInTitle}
        </Text>

        <View style={styles.form}>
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
            title={isLoading ? 'Signing in...' : MESSAGES.auth.signInButton}
            onPress={handleSignIn}
            variant="primary"
          />
        </View>

        <View style={styles.footer}>
          <Text variant="body" color="secondary">
            {MESSAGES.auth.noAccount}
          </Text>
          <Button
            title="Sign Up"
            onPress={() => navigation.navigate('SignUp')}
            variant="subtle"
            style={styles.footerLink}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
