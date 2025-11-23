export const format = (date: string | Date, pattern: string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const pad = (n: number) => n.toString().padStart(2, '0');

  const map: Record<string, string> = {
    dd: pad(d.getDate()),
    MM: pad(d.getMonth() + 1),
    yyyy: d.getFullYear().toString(),
    HH: pad(d.getHours()),
    mm: pad(d.getMinutes()),
  };

  return pattern.replace(/dd|MM|yyyy|HH|mm/g, (m) => map[m]);
};

export const getYear = (date: string | Date): number => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.getFullYear();
};