
import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import BasicInfoStep from '@/components/registration/BasicInfoStep';
import WinePreferencesStep from '@/components/registration/WinePreferencesStep';
import FinalStep from '@/components/registration/FinalStep';
import QuickRegistration138 from '@/components/registration/QuickRegistration138';
import { useRegistrationData } from '@/hooks/useRegistrationData';
import { buildAuthRedirectPath, getSafeRedirectPath } from '@/utils/navigation';
import { useI18n } from '@/i18n';
import { Capacitor } from '@capacitor/core';
import { keepForNewAccount203 } from '@/utils/pendingSave160';

const Registration = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { t } = useI18n();
  const isNative = Capacitor.isNativePlatform();
  const [currentStep, setCurrentStep] = useState(1);
  const [emailConfirmationAddress, setEmailConfirmationAddress] = useState('');
  const { registrationData, updateRegistrationData, saveRegistrationData, isSaving } = useRegistrationData();
  const redirectPath = getSafeRedirectPath(searchParams.get('redirect'));

  React.useEffect(() => {
    document.title = 'Matchrim | Registro';
  }, []);

  const totalSteps = 3;

  // Redirect if already authenticated
  React.useEffect(() => {
    if (user) {
      navigate(redirectPath, { replace: true });
    }
  }, [user, navigate, redirectPath]);

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = async () => {
    const result = await saveRegistrationData();
    if (result.success && result.requiresEmailConfirmation) {
      setEmailConfirmationAddress(registrationData.email); keepForNewAccount203(registrationData.email); // 203: iOS may close the app while they are in Mail
      return;
    }

    if (result.success) {
      navigate(redirectPath);
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Información Básica';
      case 2: return 'Preferencias de Vino';
      case 3: return 'Finalizar Registro';
      default: return 'Registro';
    }
  };

  const renderStep = () => {
    if (isNative) return <QuickRegistration138 data={registrationData} onUpdate={updateRegistrationData} onComplete={handleComplete} isSaving={isSaving} />;
    switch (currentStep) {
      case 1:
        return (
          <BasicInfoStep
            data={registrationData}
            onUpdate={updateRegistrationData}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <WinePreferencesStep
            data={registrationData}
            onUpdate={updateRegistrationData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 3:
        return (
          <FinalStep
            data={registrationData}
            onUpdate={updateRegistrationData}
            onComplete={handleComplete}
            onPrevious={handlePrevious}
            isSaving={isSaving}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={isNative ? 'matchrim-app-shell min-h-screen px-[calc(16px+var(--matchrim-safe-left))] pb-[calc(24px+var(--matchrim-safe-bottom))] pt-[calc(16px+var(--matchrim-safe-top))]' : 'min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-4'}>
      <div className={isNative ? 'mx-auto w-full min-w-0 max-w-2xl [overflow-wrap:anywhere]' : 'w-full max-w-2xl'}>
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              // 134: on steps 2-3 "Volver" left the flow and lost everything typed.
              if (isNative && currentStep > 1) { handlePrevious(); return; }
              if (window.history.length > 1) {
                navigate(-1);
              } else {
                navigate('/');
              }
            }}
            className={isNative ? 'h-auto min-h-[44px] min-w-[44px] gap-1 whitespace-normal px-[12px] py-[8px] text-red-900' : 'gap-1 text-red-900'}
          >
            <ArrowLeft className="h-4 w-4" />
            {t('common.back')}
          </Button>
        </div>
        <div className="text-center mb-8">
          <img 
            src="/lovable-uploads/cf98d0b7-f33d-40fe-bd49-d139d0354da1.png" 
            alt="Logo Matchrim" 
            className="h-16 w-16 mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold text-red-900">Matchrim</h1>
          <p className="text-red-600">{isNative ? 'Para guardar tus gustos y tus vinos' : 'Descubre tu perfil de vino perfecto'}</p>
        </div>

        {emailConfirmationAddress ? (
          <Card className={isNative ? 'min-w-0 border-0 bg-transparent shadow-none' : undefined}>
            <CardHeader className={isNative ? 'min-w-0 p-0 pb-[16px] [overflow-wrap:anywhere]' : undefined}>
              <CardTitle className="text-center text-red-900">Revisa tu email</CardTitle>
              <CardDescription className="text-center">
                Hemos creado tu cuenta y enviado un enlace de confirmación a {emailConfirmationAddress}.
              </CardDescription>
            </CardHeader>
            <CardContent className={isNative ? 'min-w-0 space-y-4 p-0 text-center' : 'space-y-4 text-center'}>
              <p className="text-sm leading-6 text-gray-600">
                {isNative ? 'Abre el correo (mira también en spam) y toca el enlace. Después vuelve aquí y entra con tu contraseña.' : 'Abre el enlace desde tu bandeja de entrada o spam. Después podrás iniciar sesión y continuar hacia tu zona personal.'}
              </p>
              <Button
                onClick={() => navigate(buildAuthRedirectPath(redirectPath), isNative ? { state: { email203: emailConfirmationAddress } } : undefined)}
                className={isNative ? 'h-auto min-h-[44px] w-full min-w-0 whitespace-normal bg-red-700 px-[12px] py-[10px] hover:bg-red-800' : 'w-full bg-red-700 hover:bg-red-800'}
              >
                Ir a iniciar sesión
              </Button>
              <Button
                onClick={() => navigate('/')}
                variant="outline"
                className={isNative ? 'h-auto min-h-[44px] w-full min-w-0 whitespace-normal border-red-200 px-[12px] py-[10px] text-red-800 hover:bg-red-50' : 'w-full border-red-200 text-red-800 hover:bg-red-50'}
              >
                Volver a Matchrim
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className={isNative ? 'min-w-0 border-0 bg-transparent shadow-none' : undefined}>
            <CardHeader className={isNative ? 'min-w-0 p-0 pb-[16px]' : undefined}>
              <div className={isNative ? 'flex min-w-0 flex-col items-start gap-[8px]' : 'flex items-center justify-between'}>
                <CardTitle className="text-red-900">{isNative ? 'Crea tu cuenta' : getStepTitle()}</CardTitle>
                {isNative ? <span className="text-sm text-red-600">Solo email y contraseña. Menos de un minuto.</span> : <span className="text-sm text-red-600">
                  Paso {currentStep} de {totalSteps}
                </span>}
              </div>
              {!isNative && <div className="w-full bg-red-100 rounded-full h-2">
                <div
                  className="bg-red-700 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                />
              </div>}
            </CardHeader>
            <CardContent className={isNative ? 'min-w-0 p-0' : undefined}>
              {renderStep()}
            </CardContent>
          </Card>
        )}
        <div className={isNative ? 'mt-5 flex min-w-0 flex-wrap items-center justify-center gap-[8px] text-sm text-red-900' : 'mt-5 flex items-center justify-center gap-4 text-xs text-red-900'}>
          <Link to="/privacy" className={isNative ? 'inline-flex min-h-[44px] min-w-[44px] items-center py-[10px] hover:underline' : 'hover:underline'}>
            Privacidad
          </Link>
          <span className="text-red-300">|</span>
          <Link to="/terms" className={isNative ? 'inline-flex min-h-[44px] min-w-[44px] items-center py-[10px] hover:underline' : 'hover:underline'}>
            Términos
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Registration;
