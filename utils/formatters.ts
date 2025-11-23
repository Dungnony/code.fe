import { format } from './dateUtils';

export const formatDate = (value?: string | Date | null): string =>
  value ? format(value, 'dd/MM/yyyy') : '';

export const formatDateTime = (value?: string | Date | null): string =>
  value ? format(value, 'dd/MM/yyyy HH:mm') : '';