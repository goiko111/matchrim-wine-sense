import { EdgeFunctionError } from './edgeFunctionResilience';

/** 204: the same with several photos: why, how many are kept and what helps. A closer photo only when it may be the photo. */
export const severalPhotosFailure204 = (why: string | null, photos: number): string => { const kept = `Guardamos las ${photos} fotos`;
  if (/límite de uso/.test(why ?? '')) return `El servicio ha alcanzado su límite de uso. ${kept}: vuelve a intentarlo más tarde.`;
  if (/no se ha podido conectar/i.test(why ?? '')) return `No se ha podido conectar. ${kept}: comprueba tu conexión y vuelve a intentarlo.`;
  if (/tardó demasiado/.test(why ?? '')) return `La lectura ha tardado demasiado. ${kept}: puedes volver a intentarlo ahora o más tarde.`;
  return `${kept}. Puedes volver a intentarlo ahora o más tarde, o hacer otra más de cerca.`; };
export const nativeMenuScanFailure = (failure: unknown) => {
  if (failure instanceof EdgeFunctionError && [402, 429].includes(failure.status ?? 0)) {
    return 'El servicio ha alcanzado su límite de uso. Conservo la foto; vuelve a intentarlo más tarde.';
  }
  const message = failure instanceof Error ? failure.message : '';
  if (/timed?\s*out|timeout|tiempo|deadline/i.test(message)) {
    return 'La lectura tardó demasiado. Puedes reintentar la foto o analizarla por zonas más pequeñas.';
  }
  if (failure instanceof EdgeFunctionError && failure.errorCode === 'invalid_model_response') {
    return 'No he recibido una lectura fiable. Conservo la foto para que puedas reintentarla o analizarla por zonas.';
  }
  if (/network|load failed|fetch|offline|internet/i.test(message)) {
    return 'No se ha podido conectar. Comprueba tu conexión; la foto sigue disponible para reintentar.';
  }
  return 'No he podido analizar esta carta ahora. Conservo la foto para que puedas reintentarla o elegir otra imagen.';
};
