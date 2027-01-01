
import { lazy, Suspense, useEffect, useState, useLayoutEffect, type ReactNode } from 'react';
import { Capacitor } from '@capacitor/core';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AccountNotifications from '@/components/AccountNotifications';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { useIsAdmin } from '@/hooks/useIsAdmin';
import { AppErrorBoundary } from '@/components/AppErrorBoundary';
import './App.css';
import { I18nProvider } from '@/i18n';
import { useSharedPhoto155 } from '@/utils/sharedPhoto155';
import { useSharedList211 } from '@/utils/sharedList211';
import { useShortcuts206 } from '@/utils/shortcuts206';
import { SessionExpired198 } from '@/components/SessionExpired198';
import { WarmCellar202 } from '@/components/WarmCellar202';
import { KeepOrdered207 } from '@/components/KeepOrdered207';
import { toast } from 'sonner';
import { readMark216, wakeStartOver216 } from '@/utils/startOver216';

const queryClient = new QueryClient();
// 216: before the first screen. What was left on the phone by «Empezar de cero» goes now, and what it has to say is said once the app is open.
let startedOver216 = Capacitor.isNativePlatform() ? wakeStartOver216() : null;

const Index = lazy(() => import('@/pages/Index'));
const Auth = lazy(() => import('@/pages/Auth'));
const Profile = lazy(() => import('@/pages/Profile'));
const Registration = lazy(() => import('@/pages/Registration'));
const Matchrim = lazy(() => import('@/pages/Matchrim'));
const LiquidIntelligence = lazy(() => import('@/pages/LiquidIntelligence'));
const ImportCSV = lazy(() => import('@/pages/ImportCSV'));
const Admin = lazy(() => import('@/pages/Admin'));
const DataViewer = lazy(() => import('@/pages/DataViewer'));
const WineStyles = lazy(() => import('@/pages/WineStyles'));
const WineStyleDetail = lazy(() => import('@/pages/WineStyleDetail'));
const WineDetail = lazy(() => import('@/pages/WineDetail'));
const WineSearch = lazy(() => import('@/pages/WineSearch'));
const WineImport = lazy(() => import('@/pages/WineImport'));
const MyWines = lazy(() => import('@/pages/MyWines'));
const UseMatchrim = lazy(() => import('@/pages/UseMatchrim'));
const Scan = lazy(() => import('@/pages/Scan'));
const Restaurant = lazy(() => import('@/pages/Restaurant'));
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'));
const Terms = lazy(() => import('@/pages/Terms'));
const AccountDeletion = lazy(() => import('@/pages/AccountDeletion'));
const StartOver216 = lazy(() => import('@/pages/StartOver216'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const ForgotPassword = lazy(() => import('@/pages/ForgotPassword'));
const ResetPassword = lazy(() => import('@/pages/ResetPassword'));

function PageFallback() {
  const isNative = Capacitor.isNativePlatform();
  const location = useLocation();
  const navigate = useNavigate();
  const [delayed, setDelayed] = useState(false);
  useEffect(() => {
    setDelayed(false);
    if (!isNative) return;
    const timer = window.setTimeout(() => setDelayed(true), 10000);
    return () => window.clearTimeout(timer);
  }, [isNative, location.pathname, location.search]);
  if (isNative) return (
    <main className="matchrim-native-safe-x flex min-h-screen items-center justify-center bg-slate-50 px-5 pt-[var(--matchrim-safe-top)] pb-[var(--matchrim-safe-bottom)]">
      <div className="w-full max-w-sm space-y-4 text-center">
        <p role="status" className="text-slate-700">{delayed ? 'Esta pantalla est\u00e1 tardando m\u00e1s de lo esperado.' : 'Cargando Matchrim...'}</p>
        {delayed && <div className="flex flex-wrap justify-center gap-3">
          <Button variant="outline" onClick={() => navigate('/', { replace: true })}><ArrowLeft className="mr-2 h-4 w-4" />Inicio</Button>
          <Button onClick={() => window.location.reload()}><RefreshCw className="mr-2 h-4 w-4" />Reintentar</Button>
        </div>}
      </div>
    </main>
  );
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary/20">
      <p className="text-muted-foreground">Cargando Matchrim...</p>
    </div>
  );
}

function AdminOnly({ children }: { children: ReactNode }) {
  const { isAdmin, loading } = useIsAdmin();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary/20">
        <p className="text-muted-foreground">Verificando permisos...</p>
      </div>
    );
  }

  return isAdmin ? <>{children}</> : <Navigate to="/" replace />;
}

// 216 (iOS): «Empezar de cero» cut half-way is finished, or left as it is, on its screen, before anything else: a wine rated meanwhile would go with the others.
const AUTH216 = ['/auth', '/forgot-password', '/reset-password'];
function FinishStartOver216() {
  const { user } = useAuth(), { pathname } = useLocation(), navigate = useNavigate(), owner = user?.id ?? null;
  useEffect(() => {
    const mark = readMark216(owner);
    if (mark && mark.step !== 'done' && pathname !== '/account/start-over' && !AUTH216.includes(pathname)) navigate('/account/start-over', { replace: true });
  }, [navigate, owner, pathname]);
  useEffect(() => {
    if (!owner || !startedOver216) return;
    const told = startedOver216; startedOver216 = null;
    toast.success(told, { duration: 10_000, action: { label: 'Hacer el test', onClick: () => navigate('/matchrim') } });
  }, [navigate, owner]);
  return null;
}

function AppRoutes() {
  const location = useLocation();
  const resetKey = `${location.pathname}${location.search}`;
  useSharedPhoto155();
  useSharedList211();
  useShortcuts206();
  useLayoutEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    (document.activeElement as HTMLElement | null)?.blur();
    // 176: a screen opened from a page that was still moving (seen on the owner's iPhone and once in the simulator:
    // Perfil › a style) appeared part-way down, its title hidden — the old movement went on after the jump to the top.
    // The page is frozen for one frame, which stops a glide, and for half a second any movement the person did not
    // make with a finger is sent back to the top.
    const root = document.documentElement, before = root.style.overflow;
    root.style.overflow = 'hidden';
    window.scrollTo({ top: 0, behavior: 'instant' });
    let touched = false;
    const onTouch = () => { touched = true; };
    const hold = () => { if (!touched && window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' }); };
    const stop = () => { window.removeEventListener('scroll', hold); window.removeEventListener('touchstart', onTouch); };
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('scroll', hold, { passive: true });
    const frame = requestAnimationFrame(() => { root.style.overflow = before; hold(); });
    const timer = window.setTimeout(stop, 500);
    return () => { cancelAnimationFrame(frame); window.clearTimeout(timer); stop(); root.style.overflow = before; };
  }, [location.pathname]);

  return (
    <AppErrorBoundary resetKey={resetKey}>
      <div className="App">
        <div className="matchrim-safe-area-top-guard" aria-hidden="true" />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/matchrim" element={<Matchrim />} />
            <Route path="/usar-matchrim" element={<UseMatchrim />} />
            <Route path="/escanear" element={<Scan />} />
            <Route path="/escanear/:mode" element={<Scan />} />
            <Route path="/restaurante" element={<Restaurant />} />
            <Route path="/inteligencia-liquida" element={<LiquidIntelligence />} />
            <Route path="/liquid-intelligence" element={<Navigate to="/inteligencia-liquida" replace />} />
            <Route path="/import-csv" element={<AdminOnly><ImportCSV /></AdminOnly>} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/data-viewer" element={<AdminOnly><DataViewer /></AdminOnly>} />
            <Route path="/wine-styles" element={<WineStyles />} />
            <Route path="/wine-styles/:slug" element={<WineStyleDetail />} />
            <Route path="/wines/:id/:slug?" element={<WineDetail />} />
            <Route path="/wine-search" element={<AdminOnly><WineSearch /></AdminOnly>} />
            <Route path="/wine-import" element={<AdminOnly><WineImport /></AdminOnly>} />
            <Route path="/my-wines" element={<MyWines />} />
            <Route path="/my-wines/:section" element={<MyWines />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/account/delete" element={<AccountDeletion />} />
            {Capacitor.isNativePlatform() && <Route path="/account/start-over" element={<StartOver216 />} />}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <AccountNotifications />
        {Capacitor.isNativePlatform() && <SessionExpired198 />}
        {Capacitor.isNativePlatform() && <WarmCellar202 />}
        {Capacitor.isNativePlatform() && <KeepOrdered207 />}
        {Capacitor.isNativePlatform() && <FinishStartOver216 />}
      </div>
    </AppErrorBoundary>
  );
}

function App() {
  // 174 (speed audit): the first tap on each tab waited for that screen's code to be read (120–220 ms measured against
  // 20–30 ms on later visits). On iOS the four other tabs are read while the app is idle, a moment after the start.
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    const warm = () => { void import('@/pages/MyWines'); void import('@/pages/Scan'); void import('@/pages/Profile'); void import('@/pages/LiquidIntelligence'); };
    const timer = window.setTimeout(warm, 2500);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    // 199: the boundary of the screens does not reach the account and the language, where a failure left a blank app with no way out.
    <AppErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <AuthProvider>
          <Router>
            <AppRoutes />
          </Router>
        </AuthProvider>
      </I18nProvider>
    </QueryClientProvider>
    </AppErrorBoundary>
  );
}

export default App;
