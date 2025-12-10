import { useState } from 'react';
import { enrollmentApi } from '../api/enrollmentApi';
import type { Enrollment, CreateEnrollmentRequest } from '../types/enrollment';

interface UseEnrollmentReturn {
  enroll: (request: CreateEnrollmentRequest) => Promise<Enrollment | null>;
  cancel: (enrollmentId: number) => Promise<Enrollment | null>;
  loading: boolean;
  error: string | null;
}

export const useEnrollment = (): UseEnrollmentReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const enroll = async (request: CreateEnrollmentRequest): Promise<Enrollment | null> => {
    setLoading(true);
    setError(null);

    try {
      const enrollment = await enrollmentApi.enrollCourse(request);
      console.log('Enrollment successful:', enrollment);
      return enrollment;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to enroll in course';
      setError(errorMessage);
      console.error('Enrollment failed:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const cancel = async (enrollmentId: number): Promise<Enrollment | null> => {
    setLoading(true);
    setError(null);

    try {
      const enrollment = await enrollmentApi.cancelEnrollment(enrollmentId);
      console.log('Cancellation successful:', enrollment);
      return enrollment;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to cancel enrollment';
      setError(errorMessage);
      console.error('Cancellation failed:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { enroll, cancel, loading, error };
};
