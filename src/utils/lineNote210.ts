// 210: what a line of a Winerim list says after the name of its wine: the years of its blend and a size other than a bottle, «Roda Reserva (Magnum)»,
// «Único Reserva Especial (2009-2010-2011)». The shop knows the wine without it, so it is taken off to look for it and put back when its name is shown or saved.
const NOTE = /(?:\s\((?:(?:19|20)\d{2}(?:-(?:19|20)\d{2})+|Magnum|Doble magnum|Media botella|Botella pequeña|\d+(?:,\d)? cl)\))+$/;
export const withoutNote210 = (name: string) => name.replace(NOTE, '');
export const withNote210 = (name: string, printed: string) => { const note = NOTE.exec(printed)?.[0]; return note && !NOTE.test(name) ? `${name}${note}` : name; };
