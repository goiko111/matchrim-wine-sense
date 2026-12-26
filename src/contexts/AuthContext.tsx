
import { authErrorText135, leakedPassword200, LEAKED_PASSWORD200 } from '@/utils/authErrorText135';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { buildPasswordResetRedirect, buildSignupRedirect } from '@/utils/authRedirect';
import { localAccount198, reconcileMatchrimLocalOwner } from '@/utils/matchrimLocalOwner';
import { forgetSession198, keptSession198, offline198, missed201, sameUser198, sessionEnd198, sessionKey198 } from '@/utils/keptSession198';
import { Capacitor } from '@capacitor/core';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, firstName?: string, lastName?: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  /** 198 (iOS): `leave` runs right before the account goes, so that no screen of that person is left asking who they are. */
  signOut: (leave?: () => void) => Promise<boolean>;
  resetPassword: (email: string) => Promise<{ error: any }>;
  /** 198 (iOS): the session ended by itself, not because the person signed out. */
  expired198?: boolean;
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
  // 198 (iOS): the session left on the phone counts from the first paint. Renewing it is the library's work and needs network.
  const native198 = Capacitor.isNativePlatform();
  const kept198 = () => native198 ? keptSession198(sessionKey198(import.meta.env.VITE_SUPABASE_URL)) : null;
  const [start198] = useState(() => { const kept = kept198(); if (kept) reconcileMatchrimLocalOwner(kept.user.id); return kept; });
  const [user, setUser] = useState<User | null>(start198?.user ?? null);
  const [session, setSession] = useState<Session | null>(start198);
  const [loading, setLoading] = useState(!start198);
  const [expired198, setExpired198] = useState(false);
  const leaving198 = useRef(false), closing198 = useRef(false), waiting198 = useRef(false), leave198 = useRef<(() => void) | undefined>();

  const settle198 = (event: string, given: Session | null) => {
    const next = given ?? (event === 'SIGNED_OUT' ? null : kept198());
    const { left, ended } = sessionEnd198(event, Boolean(next), leaving198.current, localAccount198());
    if (!next) { const leave = leave198.current; leave198.current = undefined; leave?.(); }
    reconcileMatchrimLocalOwner(next?.user?.id ?? null, left, ended);
    if (next) { if (!closing198.current) leaving198.current = false; setExpired198(false); } else if (ended) setExpired198(true);
    // Renewed after a while without network: another copy of the person, so that the screens read again what failed.
    const back = Boolean(given) && (waiting198.current || missed201.current); if (given || !next) missed201.current = false; waiting198.current = Boolean(next) && !given;
    setSession(next); setUser(before => !back && sameUser198(before, next?.user ?? null) ? before : next?.user ? { ...next.user } : null); setLoading(false);
  };

  useEffect(() => {
    console.log('Setting up auth state listener...');
    
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (native198) { settle198(event, session); return; }
        reconcileMatchrimLocalOwner(session?.user?.id ?? null, event === 'SIGNED_OUT');
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (native198) { settle198('CHECKED', session); return; }
      reconcileMatchrimLocalOwner(session?.user?.id ?? null);
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- once; settle198 only uses refs and setters
  useEffect(() => { if (!native198) return;
    const again = () => { if (waiting198.current) void supabase.auth.getSession(); }; // the network is back: renew now, not at the next tick
    window.addEventListener('online', again); return () => window.removeEventListener('online', again); }, [native198]);

  const signUp = async (email: string, password: string, firstName?: string, lastName?: string) => {
    try {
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
        let errorMessage = error.message;
        
        // Translate common error messages to Spanish
        const raw = error.message.toLowerCase(), wait = raw.match(/after (\d+) seconds?/), short = raw.match(/at least (\d+) characters?/);
        if (native198 && wait) {
          errorMessage = `Espera ${wait[1]} segundos y vuelve a intentarlo.`;
        } else if (native198 && short) {
          errorMessage = `La contraseña debe tener al menos ${short[1]} caracteres.`;
        } else if (native198 && raw.includes('password should contain')) {
          errorMessage = 'La contraseña es demasiado sencilla. Mezcla letras y números.';
        } else if (raw.includes('already registered')) {
          errorMessage = 'Este email ya está registrado. Intenta iniciar sesión o usa otro email.';
        } else if (raw.includes('invalid email') || (raw.includes('email') && raw.includes('invalid'))) {
          errorMessage = 'El formato del email no es válido.';
        } else if (leakedPassword200(raw)) {
          errorMessage = LEAKED_PASSWORD200;
        } else if (raw.includes('weak password') || raw.includes('password should be') || raw.includes('password is too')) {
          errorMessage = 'La contraseña debe tener al menos 6 caracteres.';
        } else if (raw.includes('rate limit') || raw.includes('too many')) {
          errorMessage = 'Demasiados intentos. Espera unos minutos y vuelve a probar.';
        } else if (raw.includes('failed to fetch') || raw.includes('load failed') || raw.includes('network')) {
          errorMessage = 'No hay conexión. Comprueba la red y vuelve a intentarlo.';
        } else {
          errorMessage = 'No se ha podido crear la cuenta. Inténtalo de nuevo.';
        }
        
        toast({
          title: "Error en el registro",
          description: errorMessage,
          variant: "destructive"
        });
        return { error };
      }

      
      if (data.user && !data.session) {
        // User created but needs email confirmation
        console.log('User created, email confirmation required');
        toast({
          title: "¡Registro exitoso!",
          description: "Te hemos enviado un email de confirmación. Por favor revisa tu bandeja de entrada y spam, y haz clic en el enlace para activar tu cuenta.",
        });
      } else if (data.session) {
        // User is immediately signed in (email confirmation disabled)
        console.log('User created and signed in');
        toast({
          title: "¡Bienvenido!",
          description: "Tu cuenta ha sido creada exitosamente."
        });
      }
      
      return { error: null };
    } catch (error: any) {
      console.error('Unexpected signup error:', error);
      toast({
        title: "Error en el registro",
        description: "Ocurrió un error inesperado. Por favor intenta de nuevo.",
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
        let errorMessage = error.message;
        
        // Translate common error messages to Spanish
        if (error.message.includes('Invalid login credentials')) {
          errorMessage = 'Credenciales incorrectas. Verifica tu email y contraseña.';
        } else if (error.message.includes('Email not confirmed')) {
          errorMessage = 'Debes confirmar tu email antes de iniciar sesión. Revisa tu bandeja de entrada.';
        } else if (Capacitor.isNativePlatform()) {
          errorMessage = authErrorText135(error.message, 'No se ha podido iniciar sesión. Inténtalo de nuevo.');
        }
        
        toast({
          title: "Error de autenticación",
          description: errorMessage,
          variant: "destructive"
        });
        return { error };
      }
      
      toast({
        title: "¡Bienvenido de vuelta!",
        description: "Has iniciado sesión exitosamente."
      });
      
      return { error: null };
    } catch (error: any) {
      console.error('Unexpected signin error:', error);
      toast({
        title: "Error de autenticación",
        description: "Ocurrió un error inesperado. Por favor intenta de nuevo.",
        variant: "destructive"
      });
      return { error };
    }
  };

  const signOut = async (leave?: () => void) => {
    leaving198.current = true; closing198.current = true; leave198.current = leave; // until somebody signs in again: this is not a session that ended by itself
    try {
      if (native198) {
        // 134 and 198: without coverage the library cannot close a session, not even «local» (it asks the server first, and one
        // that must be renewed kept trying for more than a minute). The phone then forgets it; the server's copy ends on its own.
        const closed = !offline198() && await Promise.race([supabase.auth.signOut().then(({ error }) => !error, () => false),
          new Promise<boolean>(done => window.setTimeout(() => done(false), 10_000))]);
        if (closed) { flushSync(() => settle198('SIGNED_OUT', null)); toast({ title: 'Sesión cerrada', description: 'Has cerrado sesión exitosamente.' }); return true; }
        forgetSession198(sessionKey198(import.meta.env.VITE_SUPABASE_URL));
        flushSync(() => settle198('SIGNED_OUT', null)); // said once the account has changed: the notices of the one that leaves are cleared then
        toast({ title: 'Sesión cerrada', description: 'La hemos cerrado en este iPhone.' });
        return true;
      }
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Signout error:', error);
        toast({
          title: "Error al cerrar sesión",
          description: error.message,
          variant: "destructive"
        });
        return false;
      } else {
        toast({
          title: "Sesión cerrada",
          description: "Has cerrado sesión exitosamente."
        });
        return true;
      }
    } catch (error: any) {
      console.error('Unexpected signout error:', error);
      leaving198.current = false;
      toast({
        title: "Error al cerrar sesión",
        description: "Ocurrió un error inesperado.",
        variant: "destructive"
      });
      return false;
    } finally { closing198.current = false; }
  };

  const resetPassword = async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: buildPasswordResetRedirect(),
      });
      if (error) {
        toast({ title: 'Error', description: Capacitor.isNativePlatform() ? authErrorText135(error.message, 'No se ha podido enviar el enlace. Inténtalo de nuevo.') : error.message, variant: 'destructive' });
      }
      return { error };
    } catch (error: any) {
      toast({ title: 'Error', description: Capacitor.isNativePlatform() ? authErrorText135(error?.message, 'No se ha podido enviar el enlace. Inténtalo de nuevo.') : error?.message ?? 'Unexpected', variant: 'destructive' });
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
    expired198,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
