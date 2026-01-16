import { supabase } from './client';
import { User } from '../../types';
import { SUPABASE_CONFIG } from '../../config';

export interface AuthResponse {
  user: User | null;
  error: string | null;
}

export async function signUp(
  email: string,
  password: string,
  displayName: string
): Promise<AuthResponse> {
  console.log('Supabase signUp called');
  console.log('Config check:', {
    hasUrl: !!SUPABASE_CONFIG.url,
    urlPreview: SUPABASE_CONFIG.url?.substring(0, 30) + '...',
    hasKey: !!SUPABASE_CONFIG.anonKey,
  });

  if (!SUPABASE_CONFIG.url || !SUPABASE_CONFIG.anonKey) {
    return { user: null, error: 'Supabase not configured. Check environment variables.' };
  }

  try {
    console.log('Calling supabase.auth.signUp...');
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName,
        },
      },
    });

    console.log('Supabase signUp response:', { hasData: !!data, hasUser: !!data?.user, error: error?.message });

    if (error) {
      console.log('Supabase auth error:', error);
      return { user: null, error: error.message };
    }

    if (data.user) {
      console.log('User created successfully:', data.user.id);
      // Create profile record
      const { error: profileError } = await supabase.from('profiles').insert({
        id: data.user.id,
        display_name: displayName,
        completed_fasts: 0,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      });

      if (profileError) {
        console.warn('Profile creation error:', profileError);
      }

      return {
        user: {
          id: data.user.id,
          email: data.user.email || '',
          displayName,
          completedFasts: 0,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          createdAt: data.user.created_at,
        },
        error: null,
      };
    }

    return { user: null, error: 'Unknown error during sign up' };
  } catch (err) {
    return { user: null, error: 'Network error. Please try again.' };
  }
}

export async function signIn(
  email: string,
  password: string
): Promise<AuthResponse> {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { user: null, error: error.message };
    }

    if (data.user) {
      // Fetch profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();

      return {
        user: {
          id: data.user.id,
          email: data.user.email || '',
          displayName: profile?.display_name || 'User',
          completedFasts: profile?.completed_fasts || 0,
          timezone: profile?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
          createdAt: data.user.created_at,
        },
        error: null,
      };
    }

    return { user: null, error: 'Unknown error during sign in' };
  } catch (err) {
    return { user: null, error: 'Network error. Please try again.' };
  }
}

export async function signOut(): Promise<{ error: string | null }> {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) {
      return { error: error.message };
    }
    return { error: null };
  } catch (err) {
    return { error: 'Error signing out' };
  }
}

export async function getCurrentUser(): Promise<AuthResponse> {
  try {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return { user: null, error: null };
    }

    // Fetch profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    return {
      user: {
        id: user.id,
        email: user.email || '',
        displayName: profile?.display_name || 'User',
        completedFasts: profile?.completed_fasts || 0,
        timezone: profile?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
        createdAt: user.created_at,
      },
      error: null,
    };
  } catch (err) {
    return { user: null, error: 'Error fetching user' };
  }
}

// Listen for auth state changes
export function onAuthStateChange(
  callback: (user: User | null) => void
) {
  return supabase.auth.onAuthStateChange(async (event, session) => {
    if (session?.user) {
      const { user } = await getCurrentUser();
      callback(user);
    } else {
      callback(null);
    }
  });
}
