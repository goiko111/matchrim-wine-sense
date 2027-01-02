import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { Link, useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, CheckCircle, Loader2, Trash2 } from 'lucide-react';
import Header from '@/components/Header';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { buildAuthRedirectPath } from '@/utils/navigation';
import { toast } from 'sonner';

type DeletionRequest = {
  id: string;
  status: string;
  requested_at: string;
};

const AccountDeletion = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [reason, setReason] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [existingRequest, setExistingRequest] = useState<DeletionRequest | null>(null);

  useEffect(() => {
    const loadExistingRequest = async () => {
      if (!user) {
        setExistingRequest(null);
        return;
      }

      setIsLoading(true);
      const { data, error } = await supabase
        .from('account_deletion_requests')
        .select('id, status, requested_at')
        .eq('user_id', user.id)
        .in('status', ['requested', 'processing'])
        .order('requested_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) {
        console.error('Error loading account deletion request:', error);
      }

      setExistingRequest(data);
      setIsLoading(false);
    };

    loadExistingRequest();
  }, [user]);

  const submitDeletionRequest = async () => {
    if (!user?.email) {
      navigate(buildAuthRedirectPath('/account/delete'));
      return;
    }

    if (!isConfirmed) {
      toast.error('Confirma que quieres iniciar la eliminación de tu cuenta');
      return;
    }

    setIsSubmitting(true);
    const { data, error } = await supabase
      .from('account_deletion_requests')
      .insert({
        user_id: user.id,
        email: user.email,
        reason: reason.trim() || null,
      })
      .select('id, status, requested_at')
      .single();

    setIsSubmitting(false);

    if (error) {
      console.error('Error creating account deletion request:', error);
      toast.error('No se pudo crear la solicitud de eliminación');
      return;
    }

    setExistingRequest(data);
    setReason('');
    setIsConfirmed(false);
    toast.success('Solicitud de eliminación creada');
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Header />

      {/* 134: on iOS the status bar covered the top and the tab bar the last card. */}
      <main className={Capacitor.isNativePlatform() ? 'account-delete168 mx-auto max-w-3xl px-4 pb-[calc(8rem+var(--matchrim-safe-bottom))] pt-[calc(1rem+var(--matchrim-safe-top))]' : 'mx-auto max-w-3xl px-4 py-10'}>
        <Button asChild variant="ghost" className={Capacitor.isNativePlatform() ? 'mb-6 h-auto min-h-[44px] max-w-full gap-2 whitespace-normal text-left text-red-900' : 'mb-6 gap-2 text-red-900'}>
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            Volver a Matchrim
          </Link>
        </Button>

        <section className="rounded-lg bg-red-950 px-6 py-8 text-white shadow-elegant">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-white text-red-950">
            <Trash2 className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold">Eliminar cuenta</h1>
          <p className="mt-4 text-sm leading-6 text-white/80">
            Desde aquí puedes iniciar la eliminación de tu cuenta Matchrim y los datos personales
            asociados a la app.
          </p>
        </section>

        {/* 216: whoever only wants to begin again does not have to lose the account. */}
        {Capacitor.isNativePlatform() && user && <p className="mt-4 text-sm leading-6 text-stone-700">¿Solo quieres empezar de cero? <Link to="/account/start-over" className="inline-flex min-h-[44px] items-center font-semibold text-red-900 underline">Borra tus datos y quédate con la cuenta</Link></p>}

        <div className="mt-8 space-y-5">
          {!user ? (
            <Card>
              <CardHeader>
                <CardTitle>Inicia sesión para solicitar la eliminación</CardTitle>
                <CardDescription>
                  Para proteger tu cuenta, necesitamos verificar tu identidad antes de crear la solicitud.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button onClick={() => navigate(buildAuthRedirectPath('/account/delete'))} className="bg-red-800 hover:bg-red-900">
                  Iniciar sesión
                </Button>
                <p className="text-sm leading-6 text-muted-foreground">
                  También puedes escribir desde el email de tu cuenta a{' '}
                  <a href="mailto:hola@winerim.com" className="font-medium text-red-800 hover:underline">
                    hola@winerim.com
                  </a>
                  {' '}indicando que quieres eliminar tu cuenta Matchrim.
                </p>
              </CardContent>
            </Card>
          ) : (
            <>
              {isLoading ? (
                <div className="flex min-h-28 items-center justify-center rounded-lg border bg-white">
                  <Loader2 className="mr-2 h-5 w-5 animate-spin text-red-800" />
                  Revisando solicitudes...
                </div>
              ) : existingRequest ? (
                <Alert className="border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-700" />
                  <AlertTitle>Solicitud creada</AlertTitle>
                  <AlertDescription>
                    Tu solicitud está <strong>{({ requested: 'recibida', processing: 'en curso', completed: 'completada', rejected: 'rechazada', cancelled: 'cancelada' } as Record<string, string>)[existingRequest.status] ?? existingRequest.status}</strong>. La revisaremos y
                    completaremos en un plazo razonable. Referencia: {existingRequest.id}.
                  </AlertDescription>
                </Alert>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Solicitar eliminación de cuenta</CardTitle>
                    <CardDescription>
                      Crearemos una solicitud vinculada a {user.email}. Revisaremos y eliminaremos los
                      datos asociados según la política de privacidad y las obligaciones legales aplicables.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <Alert className="border-amber-200 bg-amber-50">
                      <AlertTriangle className="h-4 w-4 text-amber-700" />
                      <AlertTitle>Antes de continuar</AlertTitle>
                      <AlertDescription>
                        La eliminación puede borrar tu perfil Matchrim, vinos guardados, puntuaciones,
                        historial de restaurantes y datos de cuenta. Algunos registros técnicos o legales
                        pueden conservarse durante el tiempo necesario.
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2">
                      <Label htmlFor="deletion-reason">Motivo opcional</Label>
                      <Textarea
                        id="deletion-reason"
                        value={reason}
                        onChange={(event) => setReason(event.target.value)}
                        placeholder="Cuéntanos si hay algo que podamos mejorar"
                      />
                    </div>

                    <label className="flex items-start gap-3 rounded-lg border border-stone-200 bg-stone-50 p-4 text-sm leading-6">
                      <input
                        type="checkbox"
                        checked={isConfirmed}
                        onChange={(event) => setIsConfirmed(event.target.checked)}
                        className="mt-1"
                      />
                      <span>
                        Entiendo que estoy iniciando la eliminación de mi cuenta Matchrim y los datos
                        personales asociados a la app.
                      </span>
                    </label>

                    <Button
                      onClick={submitDeletionRequest}
                      disabled={isSubmitting || !isConfirmed}
                      className="w-full gap-2 bg-red-800 hover:bg-red-900"
                    >
                      {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                      Solicitar eliminación
                    </Button>
                  </CardContent>
                </Card>
              )}
            </>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Privacidad</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-6 text-muted-foreground">
                Puedes consultar qué datos tratamos en la{' '}
                <Link to="/privacy" className="inline-flex min-h-11 items-center font-medium text-red-800 underline underline-offset-4">
                  política de privacidad
                </Link>
                .
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AccountDeletion;
