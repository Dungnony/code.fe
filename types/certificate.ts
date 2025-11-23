import { CERTIFICATE_RESULT } from '../utils/constants';

export interface ICertificate {
  id: string;
  studentId: string;
  courseId: string;
  result: keyof typeof CERTIFICATE_RESULT;
  issuedAt?: string;
  score?: number;
}

export type CreateCertificatePayload = Omit<ICertificate, 'id'>;
export type UpdateCertificatePayload = Partial<CreateCertificatePayload>;
