export const isRequired = (value: string | undefined | null): boolean =>
  !!value && value.trim().length > 0;

export const isEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const isPhone = (value: string): boolean =>
  /^(\+?\d{1,3}[- ]?)?\d{8,15}$/.test(value);