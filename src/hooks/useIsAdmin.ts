import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { requireSession } from '@/lib/sessionReady';

export const useIsAdmin = () => {
  const { user, loading: authLoading } = useAuth();
  const [checked, setChecked] = useState<{ userId: string; isAdmin: boolean } | null>(null);

  useEffect(() => {
    if (authLoading || !user) return;

    let cancelled = false;
    const userId = user.id;

    const checkAdminStatus = async () => {
      try {
        await requireSession();
        const { data, error } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', userId)
          .eq('role', 'admin')
          .maybeSingle();

        if (error) throw error;
        if (!cancelled) setChecked({ userId, isAdmin: Boolean(data) });
      } catch (error) {
        console.error('Error checking admin status:', error);
        // A failed check does not take away what was already confirmed for this same person.
        if (!cancelled) {
          setChecked((previous) => previous?.userId === userId ? previous : { userId, isAdmin: false });
        }
      }
    };

    void checkAdminStatus();

    return () => {
      cancelled = true;
    };
  }, [authLoading, user]);

  const known = Boolean(user) && checked?.userId === user?.id;

  return {
    isAdmin: known && Boolean(checked?.isAdmin),
    // While the session is still being read nobody knows who this is: wait instead of answering «no».
    loading: authLoading || (Boolean(user) && !known),
  };
};
