// src/hooks/useCertificates.ts
import { useEffect, useState } from 'react';
import { CERTIFICATE_RESULT } from '../utils/constants';

export interface Certificate {
  id: string;
  studentId: string;
  courseId: string;
  result: keyof typeof CERTIFICATE_RESULT;
  issuedAt?: string;
}

const MOCK_CERTIFICATES: Certificate[] = [
  {
    id: '1',
    studentId: '1',
    courseId: '1',
    result: 'PASS',
    issuedAt: '2025-04-10',
  },
];

export const useCertificates = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setCertificates(MOCK_CERTIFICATES);
      setLoading(false);
    }, 300);
  }, []);

  const upsertCertificate = (payload: Certificate) => {
    setCertificates((prev) => {
      const idx = prev.findIndex(
        (c) =>
          c.studentId === payload.studentId &&
          c.courseId === payload.courseId
      );
      if (idx === -1) return [...prev, payload];
      const copy = [...prev];
      copy[idx] = payload;
      return copy;
    });
  };

  return {
    certificates,
    loading,
    upsertCertificate,
  };
};
