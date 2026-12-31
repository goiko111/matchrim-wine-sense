/** 212: « 2022», to go after a wine's name, unless the name already says it: a list that writes «Magnum 2022» was read «Magnum 2022 2022». */
export const yearAfter212 = (name: string, year: number | string | null | undefined): string => {
  const said = String(year ?? '').trim(); if (!said || said === '0') return '';
  const numbers: string[] = name.match(/\d+/g) ?? [];
  return numbers.includes(said) ? '' : ` ${said}`;
};
