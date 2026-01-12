import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

interface AuthState {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
}

interface AuthActions {
  initialize: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<{ error: string | null }>;
  signUpWithEmail: (email: string, password: string) => Promise<{ error: string | null }>;
  signInWithOAuth: (provider: 'google' | 'github') => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
  updatePassword: (password: string) => Promise<{ error: string | null }>;
  setError: (error: string | null) => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  devtools(
    (set) => ({
      // State
      user: null,
      session: null,
      isLoading: true,
      isInitialized: false,
      error: null,

      // Actions
      initialize: async () => {
        try {
          const {
            data: { session },
          } = await supabase.auth.getSession();

          set({
            session,
            user: session?.user ?? null,
            isLoading: false,
            isInitialized: true,
          });

          // Listen for auth changes
          supabase.auth.onAuthStateChange((_event, session) => {
            set({
              session,
              user: session?.user ?? null,
            });
          });
        } catch {
          set({ isLoading: false, isInitialized: true, error: 'Failed to initialize auth' });
        }
      },

      signInWithEmail: async (email, password) => {
        set({ isLoading: true, error: null });
        const { error } = await supabase.auth.signInWithPassword({ email, password });

        if (error) {
          set({ isLoading: false, error: error.message });
          return { error: error.message };
        }

        set({ isLoading: false });
        return { error: null };
      },

      signUpWithEmail: async (email, password) => {
        set({ isLoading: true, error: null });
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });

        if (error) {
          set({ isLoading: false, error: error.message });
          return { error: error.message };
        }

        set({ isLoading: false });
        return { error: null };
      },

      signInWithOAuth: async (provider) => {
        set({ isLoading: true, error: null });
        const { error } = await supabase.auth.signInWithOAuth({
          provider,
          options: {
            redirectTo: `${window.location.origin}/auth/callback`,
          },
        });

        set({ isLoading: false });

        if (error) {
          set({ error: error.message });
          return { error: error.message };
        }

        return { error: null };
      },

      signOut: async () => {
        set({ isLoading: true });
        await supabase.auth.signOut();
        set({ user: null, session: null, isLoading: false });
      },

      resetPassword: async (email) => {
        set({ isLoading: true, error: null });
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });

        if (error) {
          set({ isLoading: false, error: error.message });
          return { error: error.message };
        }

        set({ isLoading: false });
        return { error: null };
      },

      updatePassword: async (password) => {
        set({ isLoading: true, error: null });
        const { error } = await supabase.auth.updateUser({ password });

        if (error) {
          set({ isLoading: false, error: error.message });
          return { error: error.message };
        }

        set({ isLoading: false });
        return { error: null };
      },

      setError: (error) => set({ error }),
    }),
    { name: 'AuthStore' }
  )
);
