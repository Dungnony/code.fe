export interface CommonResponse {
  success: boolean;
  message?: string;
}

export interface QueryFilter {
  [key: string]: string | number | boolean | undefined;
}
