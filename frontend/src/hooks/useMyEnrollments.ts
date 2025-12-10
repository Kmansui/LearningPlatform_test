import { useState, useEffect } from 'react';
import { enrollmentApi } from '../api/enrollmentApi';
import type { Enrollment } from '../types/enrollment';

interface UseMyEnrollmentsReturn {
  enrollments: Enrollment[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  totalCredits: number;
}

export const useMyEnrollments = (userId: number | null): UseMyEnrollmentsReturn => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEnrollments = async () => {
    if (!userId) {
      setEnrollments([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await enrollmentApi.getEnrollmentsByUserId(userId);
      const activeEnrollments = data.filter(e => e.status === 'ENROLLED');
      setEnrollments(activeEnrollments);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to fetch enrollments';
      setError(errorMessage);
      console.error('Failed to fetch enrollments:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, [userId]);

  const totalCredits = enrollments.reduce((sum, enrollment) => {
    return sum + (enrollment.course.credits || 0);
  }, 0);

  return { enrollments, loading, error, refetch: fetchEnrollments, totalCredits };
};
