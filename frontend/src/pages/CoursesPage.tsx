import React, { useState } from 'react';
import { User, Users, Loader2 } from 'lucide-react';
import { useCourses } from '../hooks/useCourses';
import { useEnrollment } from '../hooks/useEnrollment';
import { TULayout } from '../components/layout';
import { Button, Card, CardContent, Badge } from '../components/common';

export const CoursesPage: React.FC = () => {
  const { courses, loading, error, refetch } = useCourses(true);
  const { enroll, loading: enrolling, error: enrollError } = useEnrollment();
  const [enrolledCourseId, setEnrolledCourseId] = useState<number | null>(null);

  const handleEnroll = async (courseId: number) => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      alert('로그인이 필요합니다');
      return;
    }

    const user = JSON.parse(userStr);
    const result = await enroll({ userId: user.id, courseId });

    if (result) {
      setEnrolledCourseId(courseId);
      alert('수강 신청이 완료되었습니다!');
      refetch();
    } else if (enrollError) {
      alert(enrollError);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return <Badge variant="active">수강 가능</Badge>;
      case 'FULL':
        return <Badge variant="inactive">마감</Badge>;
      case 'CLOSED':
        return <Badge variant="ended">폐강</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  if (loading) {
    return (
      <TULayout>
        <div className="flex items-center justify-center min-h-[50vh]">
          <Loader2 className="h-8 w-8 text-brand-purple animate-spin" />
        </div>
      </TULayout>
    );
  }

  if (error) {
    return (
      <TULayout>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Card variant="glass" className="p-8 text-center">
            <p className="text-red-400">{error}</p>
          </Card>
        </div>
      </TULayout>
    );
  }

  return (
    <TULayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">강의 목록</h1>
          <p className="text-tu-text-secondary">수강 가능한 강의를 확인하세요</p>
        </div>

        {/* Courses Grid */}
        {courses.length === 0 ? (
          <Card variant="glass" className="p-12 text-center">
            <p className="text-tu-text-secondary">현재 개설된 강의가 없습니다</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} variant="glass" className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white">{course.name}</h3>
                    {getStatusBadge(course.status)}
                  </div>

                  <p className="text-tu-text-secondary text-sm mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-tu-text-secondary">
                      <User className="h-4 w-4" />
                      <span>{course.instructor}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-tu-text-secondary">
                      <Users className="h-4 w-4" />
                      <span>{course.currentEnrollment}/{course.capacity}명</span>
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => handleEnroll(course.id)}
                    disabled={enrolling || course.status !== 'AVAILABLE'}
                  >
                    {enrolling && enrolledCourseId === course.id
                      ? '신청 중...'
                      : course.status === 'AVAILABLE'
                      ? '수강 신청'
                      : course.status === 'FULL'
                      ? '마감됨'
                      : '신청 불가'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </TULayout>
  );
};
