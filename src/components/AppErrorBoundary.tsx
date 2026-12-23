import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Capacitor } from '@capacitor/core';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PilotFeedback130 } from '@/components/PilotFeedback130';
import { heal199 } from '@/utils/heal199';
import { offline198 } from '@/utils/keptSession198';

interface AppErrorBoundaryProps {
  children: ReactNode;
  resetKey?: string;
}

interface AppErrorBoundaryState {
  hasError: boolean;
  message: string | null;
  isRecoverableAssetError: boolean;
  healing199?: boolean;
}

const recoverableAssetErrorPattern =
  /Failed to fetch dynamically imported module|Unable to preload CSS|Loading chunk|Importing a module script failed|dynamically imported module/i;

const isRecoverableAssetError = (message: string) => recoverableAssetErrorPattern.test(message);

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = {
    hasError: false,
    message: null,
    isRecoverableAssetError: false,
  };

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    const message = error.message || 'Error inesperado';
    return {
      hasError: true,
      message,
      isRecoverableAssetError: isRecoverableAssetError(message),
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('App render error:', error, errorInfo);

    const message = error.message || '';
    if (!isRecoverableAssetError(message)) {
      if (Capacitor.isNativePlatform() && heal199(offline198())) { this.setState({ healing199: true }); window.location.reload(); }
      return;
    }

    const reloadKey = `matchrim:asset-reload:${this.props.resetKey || window.location.pathname}`;
    if (window.sessionStorage.getItem(reloadKey)) return;

    window.sessionStorage.setItem(reloadKey, '1');
    window.location.reload();
  }

  componentDidUpdate(prevProps: AppErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, message: null, isRecoverableAssetError: false, healing199: false });
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    if (Capacitor.isNativePlatform()) return this.state.healing199
      ? <main className="flex min-h-screen items-center justify-center px-6 text-base text-stone-600" role="status">Un momento…</main>
      : <main className="flex min-h-screen items-center px-4 py-10" data-testid="screen-failed199">
        <section className="mx-auto w-full max-w-lg space-y-4 rounded-2xl bg-white p-5 shadow-sm [html.matchrim-accessibility-text_&]:p-[14px]">
          <h1 className="text-xl font-semibold leading-7 text-stone-950">Esta pantalla ha fallado</h1>
          <p className="text-base leading-7 text-stone-700">El fallo es nuestro. Lo que tienes guardado en tu cuenta sigue ahí. Vuelve a intentarlo; si se repite, cuéntanoslo y lo arreglamos.</p>
          <div className="grid gap-2">
            <Button className="h-auto min-h-12 whitespace-normal rounded-full bg-red-900 hover:bg-red-950" onClick={() => window.location.reload()}>Reintentar</Button>
            <Button variant="outline" className="h-auto min-h-12 whitespace-normal rounded-full" onClick={() => window.location.assign('/')}>Ir a Inicio</Button>
            <PilotFeedback130 label="Contarnos qué ha pasado" context={{ where: 'fallo', failure: `${window.location.pathname} · ${this.state.message ?? ''}` }} />
          </div>
        </section>
      </main>;

    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-red-950 via-red-900 to-stone-950 px-4 py-10">
        <Card className="w-full max-w-lg border-red-100">
          <CardHeader>
            <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-lg bg-red-50 text-red-800">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <CardTitle>No se ha podido cargar esta pantalla</CardTitle>
            <CardDescription>
              {this.state.isRecoverableAssetError
                ? 'Hemos actualizado la app y esta pantalla necesita recargarse.'
                : 'Winerim sigue funcionando, pero esta vista ha tenido un error puntual.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {this.state.message && (
              <div className="rounded-lg border bg-muted/40 p-3 text-sm text-muted-foreground">
                {this.state.message}
              </div>
            )}
            <div className="grid gap-2 sm:grid-cols-2">
              <Button className="gap-2 bg-red-800 hover:bg-red-900" onClick={() => window.location.reload()}>
                <RefreshCw className="h-4 w-4" />
                {this.state.isRecoverableAssetError ? 'Actualizar app' : 'Reintentar'}
              </Button>
              <Button variant="outline" className="gap-2" onClick={() => window.location.assign('/')}>
                <Home className="h-4 w-4" />
                Ir al inicio
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }
}
