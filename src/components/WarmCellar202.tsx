import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';

/** 202 (iOS): with no list kept on this phone (just signed in, a new phone) the first «Mis vinos» waited for the server. It is read once
    they have been a moment on another screen, right after the code of the tabs (App); with a list kept, nothing is asked for. */
export const WarmCellar202 = () => { const owner = useAuth().user?.id ?? null;
  useEffect(() => { if (!owner) return;
    const timer = window.setTimeout(() => { void import('@/pages/MyWines').then(page => page.warmCellar202(owner)).catch(() => undefined); }, 3000);
    return () => window.clearTimeout(timer); }, [owner]);
  return null; };
