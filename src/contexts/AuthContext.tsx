
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { buildPasswordResetRedirect, buildSignupRedirect } from '@/utils/authRedirect';
import { authMessage } from '@/utils/authMessage';
import { SESSION_ENDED_EVENT, requireSession, sessionState } from '@/lib/sessionReady';
import { useI18n } from '@/i18n';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, firstName?: string, lastName?: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: any }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const { t } = useI18n();
  const signedIn = useRef(false);

  useEffect(() => {
    console.log('Setting up auth state listener...');
    
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('Auth state changed:', event, session?.user?.email);
        signedIn.current = Boolean(session);
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      console.log('Initial session check:', session?.user?.email);
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Back from sleep or from a cut: renew now instead of living a minute with the public key.
    const recover = () => {
      if (document.visibilityState === 'hidden') return;
      if (signedIn.current) requireSession().catch(() => {});
      else void sessionState();
    };
    const ended = () => {
      signedIn.current = false;
      setSession(null);
      setUser(null);
    };
    window.addEventListener(SESSION_ENDED_EVENT, ended);
    window.addEventListener('online', recover);
    document.addEventListener('visibilitychange', recover);

    return () => {
      subscription.unsubscribe();
      window.removeEventListener(SESSION_ENDED_EVENT, ended);
      window.removeEventListener('online', recover);
      document.removeEventListener('visibilitychange', recover);
    };
  }, []);

  const signUp = async (email: string, password: string, firstName?: string, lastName?: string) => {
    try {
      console.log('Attempting signup for:', email);
      const redirectUrl = buildSignupRedirect();

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            first_name: firstName,
            last_name: lastName,
            preferred_language: 'ES'
          }
        }
      });
      
      if (error) {
        console.error('Signup error:', error);
        toast({
          title: t('account.signUpFailed'),
          description: authMessage(error, t),
          variant: "destructive"
        });
        return { error };
      }

      console.log('Signup response:', data);
      
      if (data.user && !data.session) {
        // User created but needs email confirmation
        console.log('User created, email confirmation required');
        toast({
          title: t('account.signedUpTitle'),
          description: t('account.signedUpText'),
        });
      } else if (data.session) {
        // User is immediately signed in (email confirmation disabled)
        console.log('User created and signed in');
        toast({
          title: t('account.welcomeTitle'),
          description: t('account.welcomeText')
        });
      }
      
      return { error: null };
    } catch (error: any) {
      console.error('Unexpected signup error:', error);
      toast({
        title: t('account.signUpFailed'),
        description: authMessage(error, t),
        variant: "destructive"
      });
      return { error };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      if (error) {
        console.error('Signin error:', error);
        toast({
          title: t('account.signInFailed'),
          description: authMessage(error, t),
          variant: "destructive"
        });
        return { error };
      }
      
      console.log('Signin successful for:', data.user?.email);
      toast({
        title: t('account.backTitle'),
        description: t('account.backText')
      });
      
      return { error: null };
    } catch (error: any) {
      console.error('Unexpected signin error:', error);
      toast({
        title: t('account.signInFailed'),
        description: authMessage(error, t),
        variant: "destructive"
      });
      return { error };
    }
  };

  const signOut = async () => {
    const slow = window.setTimeout(() => toast({
      title: t('account.waitTitle'),
      description: t('account.waitText')
    }), 3000);

    try {
      // With the session expired and no network the library refuses to sign out: say so, do not pretend.
      const state = user ? await sessionState() : 'ready';
      if (state !== 'unreachable') {
        const { error } = await supabase.auth.signOut();
        if (error) console.error('Signout error:', error);
      }
    } catch (error: any) {
      console.error('Unexpected signout error:', error);
    } finally {
      window.clearTimeout(slow);
    }

    // What counts is whether this device forgot the session, not whether the server could be told.
    if (signedIn.current) {
      toast({
        title: t('account.signOutFailed'),
        description: t('account.signOutFailedText'),
        variant: "destructive"
      });
      return;
    }

    toast({
      title: t('account.signedOutTitle'),
      description: t('account.signedOutText')
    });
  };

  const resetPassword = async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: buildPasswordResetRedirect(),
      });
      if (error) {
        toast({ title: t('account.recoverFailed'), description: authMessage(error, t), variant: 'destructive' });
      }
      return { error };
    } catch (error: any) {
      toast({ title: t('account.recoverFailed'), description: authMessage(error, t), variant: 'destructive' });
      return { error };
    }
  };

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
