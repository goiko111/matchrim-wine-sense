import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Capacitor } from '@capacitor/core';
import { nativePrivacySections97 } from '@/utils/nativePrivacy97';

const sections = [
  {
    title: 'Datos que tratamos',
    items: [
      'Datos de cuenta: email, nombre y preferencias indicadas durante el registro.',
      'Perfil Matchrim: respuestas del test sensorial, código generado y atributos de gusto.',
      'Mis vinos: vinos guardados, puntuaciones, notas, afinidad y lugar de consumo cuando lo indiques.',
      'Uso en restaurantes: restaurante indicado, código Matchrim usado y señales de demanda para Winerim.',
      'Imágenes seleccionadas: etiquetas, botellas, expositores, cartas, pizarras, menús o platos que eliges analizar.',
      'Resultados del análisis: regiones detectadas, texto OCR, candidatos, correcciones, confianza y afinidad.',
      'Datos técnicos necesarios para operar el servicio, seguridad, diagnóstico y prevención de abuso.',
    ],
  },
  {
    title: 'Para qué usamos los datos',
    items: [
      'Crear y mantener tu cuenta.',
      'Generar tu perfil sensorial y recomendar vinos compatibles.',
      'Filtrar cartas Winerim con tu código Matchrim.',
      'Detectar e identificar vinos por regiones y analizar cartas, pizarras, menús y platos.',
      'Mejorar tu perfil en función de los vinos que guardas y puntúas.',
      'Detectar demanda de Winerim en restaurantes indicados por usuarios.',
      'Mantener la seguridad, disponibilidad y calidad del servicio.',
    ],
  },
  {
    title: 'Servicios y encargados',
    items: [
      'Supabase se usa para autenticación, base de datos, almacenamiento operativo y funciones del servidor.',
      'Las funciones de visión usan actualmente Lovable AI Gateway y modelos Google Gemini para detectar regiones, leer texto y proponer candidatos. El proveedor o modelo puede cambiar y esta política se actualizará antes de usar uno nuevo en producción.',
      'Las imágenes y recortes necesarios se transmiten cifrados a esos servicios cuando pulsas analizar.',
      'No vendemos tus datos personales a terceros.',
      'No usamos tus datos para publicidad comportamental ni tracking publicitario salvo que se indique y se solicite consentimiento específico.',
    ],
  },
  {
    title: 'Conservación',
    items: [
      'Conservamos los datos de cuenta y perfil mientras mantengas la cuenta activa.',
      'Los vinos guardados y puntuaciones permanecen en tu cuenta hasta que los elimines o solicites la eliminación.',
      'Matchrim no guarda por defecto la imagen original en tu cuenta. Se mantiene en memoria durante el análisis y puede permanecer localmente mientras reintentas o revisas el resultado.',
      'Los vinos y correcciones que confirmes sí pueden guardarse en tu cuenta e historial hasta que los elimines.',
      'Los proveedores de IA que leen la imagen aplican sus propios plazos de conservación. Si quieres saber cuáles son, escribe a hola@winerim.com.',
      'Podemos conservar registros técnicos durante el tiempo necesario para seguridad, soporte y cumplimiento legal.',
    ],
  },
  {
    title: 'Cámara, fotos y control',
    items: [
      'La app solicita cámara solo al hacer una foto y fototeca solo al elegir una imagen. No recorre tu biblioteca completa.',
      'Puedes revocar esos permisos en Ajustes de iOS. Sin permiso puedes seguir usando las partes de Matchrim que no requieren imagen.',
      'Evita incluir personas, documentos, matrículas, direcciones u otros datos sensibles en el encuadre.',
      'Una identidad dudosa se muestra como candidata y puede corregirse o descartarse; Matchrim no debe convertir incertidumbre en una identidad confirmada.',
    ],
  },
  {
    title: 'Tus derechos',
    items: [
      'Puedes solicitar acceso, rectificación, eliminación, oposición o limitación del tratamiento.',
      'Puedes pedir la eliminación de tu cuenta y datos asociados.',
      'Puedes retirar consentimientos cuando el tratamiento dependa de consentimiento.',
      'Para ejercer derechos, escribe a hola@winerim.com desde el email asociado a tu cuenta.',
    ],
  },
];

// 136: `embedded` renders only the policy (no header/back link) inside the registration sheet.
const PrivacyPolicy = ({ embedded = false }: { embedded?: boolean } = {}) => {
  const isNative = Capacitor.isNativePlatform();
  const displayedSections = isNative ? nativePrivacySections97(sections) : sections;
  return (
  <div className={embedded ? 'bg-stone-50' : 'min-h-screen bg-stone-50'}>
    {!embedded && <Header />}

    <main className={embedded ? 'mx-auto max-w-4xl pb-6' : isNative ? 'mx-auto max-w-4xl pl-[calc(1rem+var(--matchrim-safe-left))] pr-[calc(1rem+var(--matchrim-safe-right))] [html.matchrim-accessibility-text_&]:pl-[calc(10px+var(--matchrim-safe-left))] [html.matchrim-accessibility-text_&]:pr-[calc(10px+var(--matchrim-safe-right))] pb-[calc(8rem+var(--matchrim-safe-bottom))] pt-[calc(1rem+var(--matchrim-safe-top))]' : 'mx-auto max-w-4xl px-4 py-10 [html.matchrim-accessibility-text_&]:px-[10px]'}>
      {!embedded && <Button asChild variant="ghost" className="mb-6 gap-2 text-red-900">
        <Link to="/">
          <ArrowLeft className="h-4 w-4" />
          Volver a Matchrim
        </Link>
      </Button>}

      <section className="rounded-lg bg-red-950 px-6 py-8 text-white shadow-elegant [html.matchrim-accessibility-text_&]:px-[14px] [html.matchrim-accessibility-text_&]:py-[20px]">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-white text-red-950">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-wide text-white/60">
          {isNative ? 'Última actualización: 21 de octubre de 2026' : 'Última actualización: 26 de agosto de 2026'}
        </p>
        <h1 className="mt-3 text-3xl font-bold [html.matchrim-accessibility-text_&]:text-[1.15rem] [html.matchrim-accessibility-text_&]:leading-tight">Política de privacidad</h1>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-white/80">
          Esta política explica cómo Matchrim, operado por Winerim, trata los datos necesarios para
          crear tu perfil sensorial, analizar imágenes de vino y guardar tus decisiones.
        </p>
      </section>

      <section className="mt-8 space-y-6">
        <div className="rounded-lg border border-stone-200 bg-white p-5 [html.matchrim-accessibility-text_&]:p-[14px]">
          <h2 className="text-xl font-semibold text-slate-950 [html.matchrim-accessibility-text_&]:text-[1rem] [html.matchrim-accessibility-text_&]:leading-tight">Responsable</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Winerim es el responsable del tratamiento de los datos asociados a Matchrim.
            Para consultas de privacidad, escribe a{' '}
            <a href="mailto:hola@winerim.com" className="font-medium text-red-800 hover:underline">
              hola@winerim.com
            </a>
            .
          </p>
        </div>

        {displayedSections.map((section) => (
          <div key={section.title} className="rounded-lg border border-stone-200 bg-white p-5 [html.matchrim-accessibility-text_&]:p-[14px]">
            <h2 className="text-xl font-semibold text-slate-950 [html.matchrim-accessibility-text_&]:text-[1rem] [html.matchrim-accessibility-text_&]:leading-tight">{section.title}</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              {section.items.map((item) => (
                <li key={item} className="flex gap-3 [html.matchrim-accessibility-text_&]:gap-[8px]">
                  <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-red-800" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="rounded-lg border border-stone-200 bg-white p-5 [html.matchrim-accessibility-text_&]:p-[14px]">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-slate-950 [html.matchrim-accessibility-text_&]:text-[1rem] [html.matchrim-accessibility-text_&]:leading-tight">
            <Mail className="h-5 w-5 text-red-800" />
            Contacto
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Para privacidad, soporte o eliminación de cuenta: {' '}
            <a href="mailto:hola@winerim.com" className="font-medium text-red-800 hover:underline">
              hola@winerim.com
            </a>
            .
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            También puedes iniciar una solicitud desde{' '}
            {/* Embedded in registration there is no account yet, and leaving would drop the form. */}
            {embedded ? 'eliminar cuenta' : <Link to="/account/delete" className="font-medium text-red-800 hover:underline">
              eliminar cuenta
            </Link>}
            .
          </p>
        </div>
      </section>
    </main>
  </div>
  );
};

export default PrivacyPolicy;
