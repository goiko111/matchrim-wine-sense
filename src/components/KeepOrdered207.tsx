import { useAuth } from '@/contexts/AuthContext';
import { useSend208, useSettled207 } from '@/services/ordered207';
import { useReminders207 } from '@/utils/reminders207';

/** 207: mounted once in the iOS app. The notices of the phone say what there is to ask, and a wine rated elsewhere is no longer asked about.
 *  208: and what they answered without coverage goes to Mis vinos. */
export const KeepOrdered207 = () => { const { user, loading } = useAuth(), owner = loading ? undefined : user?.id ?? null; useSend208(owner); useSettled207(owner); useReminders207(owner); return null; };
