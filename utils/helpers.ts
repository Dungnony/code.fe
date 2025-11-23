import { CERTIFICATE_RESULT } from './constants';

export const calculatePassRate = (results: Array<'PASS' | 'FAIL'>): number => {
  if (!results.length) return 0;
  const passCount = results.filter((r) => r === CERTIFICATE_RESULT.PASS).length;
  return Math.round((passCount / results.length) * 100);
};

export const unique = <T>(arr: T[]): T[] => Array.from(new Set(arr));