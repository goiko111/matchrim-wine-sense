import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { requireSession } from '@/lib/sessionReady';

export const useIsAdmin = () => {
  const { user, loading: authLoading } = useAuth();
  const [checked, setChecked] = useState<{ userId: string; isAdmin: boolean } | null>(null);
  const currentId = useRef<string | null>(null);
  const asking = useRef<string | null>(null);
  const answered = useRef<string | null>(null);
  currentId.current = user?.id ?? null;

  // «user» is a new object after every renewal: ask once per person, and again only if it failed.
  useEffect(() => {
    if (authLoading || !user) return;
    const userId = user.id;
    if (answered.current === userId || asking.current === userId) return;
    asking.current = userId;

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
        if (currentId.current !== userId) return;
        answered.current = userId;
        setChecked({ userId, isAdmin: Boolean(data) });
      } catch (error) {
        console.error('Error checking admin status:', error);
        if (currentId.current === userId) setChecked({ userId, isAdmin: false });
      } finally {
        if (asking.current === userId) asking.current = null;
      }
    };

    void checkAdminStatus();
  }, [authLoading, user]);

  const known = Boolean(user) && checked?.userId === user?.id;

  return {
    isAdmin: known && Boolean(checked?.isAdmin),
    // While the session is still being read nobody knows who this is: wait instead of answering «no».
    loading: authLoading || (Boolean(user) && !known),
  };
};
