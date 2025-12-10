import { useState, useEffect } from 'react';
import { courseApi } from '../api/courseApi';
import type { Course } from '../types/course';

interface UseCoursesReturn {
  courses: Course[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useCourses = (availableOnly: boolean = false): UseCoursesReturn => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCourses = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = availableOnly
        ? await courseApi.getAvailableCourses()
        : await courseApi.getAllCourses();
      setCourses(data);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to fetch courses';
      setError(errorMessage);
      console.error('Failed to fetch courses:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [availableOnly]);

  return { courses, loading, error, refetch: fetchCourses };
};
