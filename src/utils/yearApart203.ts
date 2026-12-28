/** 203: «imperial2018», written with one hand, is «imperial 2018»: glued to the name, the year found nothing. */
export const yearApart203 = (text: string): string => text.replace(/(\p{L}{3,})((?:19[5-9]|20[0-4])\d)(?!\d)/gu, '$1 $2');
