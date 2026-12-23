import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { confirm135 } from '@/utils/nativeConfirm135';
import { buildAuthRedirectPath } from '@/utils/navigation';

export const SESSION_EXPIRED198 = 'Tu sesión ha caducado. Entra otra vez para seguir donde estabas: lo que tenías en este iPhone sigue guardado.';
/** 198 (iOS): the session ended by itself. Before, the screen emptied without a word. It is said once, and signing in comes back here. */
export const SessionExpired198 = () => {
  const { user, expired198 } = useAuth(), location = useLocation(), navigate = useNavigate();
  // `navigate` is another function on every screen: with it among what the effect watches, the question came back at each step.
  const here = useRef({ where: '', navigate }); here.current = { where: `${location.pathname}${location.search}`, navigate };
  useEffect(() => { if (!expired198 || user) return;
    // «Mis vinos» and «Perfil» go to the sign-in screen by themselves, and it says so there.
    const timer = window.setTimeout(() => { if (here.current.where.startsWith('/auth')) return;
      void confirm135(SESSION_EXPIRED198, { ok: 'Entrar', cancel: 'Ahora no' }).then(yes => { if (yes) here.current.navigate(buildAuthRedirectPath(here.current.where)); }); }, 700);
    return () => window.clearTimeout(timer); }, [expired198, user]);
  return null; };
