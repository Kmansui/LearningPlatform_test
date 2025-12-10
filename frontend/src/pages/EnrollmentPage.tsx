import React, { useState, useMemo } from 'react';
import { Search, Plus, X, BookOpen, Loader2, AlertCircle } from 'lucide-react';
import { useCourses } from '../hooks/useCourses';
import { useEnrollment } from '../hooks/useEnrollment';
import { useMyEnrollments } from '../hooks/useMyEnrollments';
import { courseApi } from '../api/courseApi';
import { TULayout } from '../components/layout';
import { Button, Card, CardContent, Input, Label, Badge } from '../components/common';
import type { UserResponse } from '../types/user';

export const EnrollmentPage: React.FC = () => {
  const userStr = localStorage.getItem('user');
  const user: UserResponse | null = userStr ? JSON.parse(userStr) : null;

  const { courses, loading: coursesLoading, error: coursesError, refetch: refetchCourses } = useCourses(false);
  const { enrollments, loading: enrollmentsLoading, error: enrollmentsError, refetch: refetchEnrollments } = useMyEnrollments(user?.id || null);
  const { enroll, cancel, loading: actionLoading, error: actionError } = useEnrollment();

  const [searchTerm, setSearchTerm] = useState('');
  const [processingCourseId, setProcessingCourseId] = useState<number | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [creating, setCreating] = useState(false);

  const [newCourse, setNewCourse] = useState({
    name: '',
    description: '',
    instructor: '',
    credits: 3,
    capacity: 30,
  });

  const filteredCourses = useMemo(() => {
    return courses.filter(course =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [courses, searchTerm]);

  const enrolledCourseIds = useMemo(() => {
    return new Set(enrollments.map(e => e.course.id));
  }, [enrollments]);

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);

    try {
      await courseApi.createCourse(newCourse);
      alert('강의가 개설되었습니다!');
      setShowCreateForm(false);
      setNewCourse({
        name: '',
        description: '',
        instructor: '',
        credits: 3,
        capacity: 30,
      });
      refetchCourses();
    } catch (error: any) {
      alert(error.response?.data?.message || '강의 개설에 실패했습니다');
    } finally {
      setCreating(false);
    }
  };

  const handleEnroll = async (courseId: number) => {
    if (!user) {
      alert('로그인이 필요합니다');
      return;
    }

    setProcessingCourseId(courseId);
    const result = await enroll({ userId: user.id, courseId });

    if (result) {
      alert('수강 신청이 완료되었습니다!');
      await Promise.all([refetchCourses(), refetchEnrollments()]);
    } else if (actionError) {
      alert(actionError);
    }
    setProcessingCourseId(null);
  };

  const handleCancel = async (enrollmentId: number, courseName: string) => {
    if (!window.confirm(`"${courseName}" 과목을 수강 취소하시겠습니까?`)) {
      return;
    }

    const result = await cancel(enrollmentId);

    if (result) {
      alert('수강 취소가 완료되었습니다');
      await Promise.all([refetchCourses(), refetchEnrollments()]);
    } else if (actionError) {
      alert(actionError);
    }
  };

  const getButtonVariant = (course: any) => {
    const isEnrolled = enrolledCourseIds.has(course.id);
    const isFull = course.status === 'FULL';
    const isClosed = course.status === 'CLOSED';
    const isProcessing = processingCourseId === course.id && actionLoading;

    if (isProcessing) return { text: '처리중...', disabled: true, variant: 'outline' as const };
    if (isEnrolled) return { text: '신청완료', disabled: true, variant: 'outline' as const };
    if (isClosed) return { text: '폐강', disabled: true, variant: 'outline' as const };
    if (isFull) return { text: '마감', disabled: true, variant: 'outline' as const };
    return { text: '신청하기', disabled: false, variant: 'primary' as const };
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return <Badge variant="active">가능</Badge>;
      case 'FULL':
        return <Badge variant="inactive">마감</Badge>;
      case 'CLOSED':
        return <Badge variant="ended">폐강</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <TULayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">수강 신청</h1>
          {user && <p className="text-tu-text-secondary">{user.name}님, 환영합니다</p>}
        </div>

        {/* Create Course Section */}
        <Card variant="glass" className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-brand-green" />
                <h2 className="text-xl font-semibold text-white">강의 개설</h2>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCreateForm(!showCreateForm)}
              >
                {showCreateForm ? '닫기' : '강의 개설하기'}
              </Button>
            </div>

            {showCreateForm && (
              <form onSubmit={handleCreateCourse} className="space-y-4 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>강의명 *</Label>
                    <Input
                      type="text"
                      value={newCourse.name}
                      onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
                      required
                      placeholder="예: 자료구조"
                    />
                  </div>
                  <div>
                    <Label>교수명 *</Label>
                    <Input
                      type="text"
                      value={newCourse.instructor}
                      onChange={(e) => setNewCourse({ ...newCourse, instructor: e.target.value })}
                      required
                      placeholder="예: 김교수"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>학점 *</Label>
                    <Input
                      type="number"
                      min="1"
                      max="4"
                      value={newCourse.credits}
                      onChange={(e) => setNewCourse({ ...newCourse, credits: parseInt(e.target.value) })}
                      required
                    />
                  </div>
                  <div>
                    <Label>정원 *</Label>
                    <Input
                      type="number"
                      min="1"
                      value={newCourse.capacity}
                      onChange={(e) => setNewCourse({ ...newCourse, capacity: parseInt(e.target.value) })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label>강의 설명 *</Label>
                  <textarea
                    value={newCourse.description}
                    onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                    required
                    placeholder="강의에 대한 설명을 입력하세요"
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div className="flex gap-3">
                  <Button type="submit" disabled={creating}>
                    {creating ? '개설 중...' : '강의 개설'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowCreateForm(false)}
                  >
                    취소
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Available Courses Section */}
        <Card variant="glass" className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-brand-blue" />
                <h2 className="text-xl font-semibold text-white">개설 강의 목록</h2>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                <Input
                  type="text"
                  placeholder="강의명 또는 교수명 검색..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {coursesLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 text-brand-purple animate-spin" />
              </div>
            ) : coursesError ? (
              <div className="flex items-center gap-2 p-4 bg-red-500/10 rounded-xl text-red-400">
                <AlertCircle className="h-5 w-5" />
                <span>{coursesError}</span>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 px-4 text-tu-text-secondary font-medium text-sm">강의명</th>
                      <th className="text-left py-3 px-4 text-tu-text-secondary font-medium text-sm">교수명</th>
                      <th className="text-center py-3 px-4 text-tu-text-secondary font-medium text-sm">학점</th>
                      <th className="text-center py-3 px-4 text-tu-text-secondary font-medium text-sm">정원</th>
                      <th className="text-center py-3 px-4 text-tu-text-secondary font-medium text-sm">상태</th>
                      <th className="text-center py-3 px-4 text-tu-text-secondary font-medium text-sm">신청</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCourses.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-12 text-tu-text-secondary">
                          {searchTerm ? '검색 결과가 없습니다' : '개설된 강의가 없습니다'}
                        </td>
                      </tr>
                    ) : (
                      filteredCourses.map((course) => {
                        const buttonStatus = getButtonVariant(course);
                        return (
                          <tr key={course.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                            <td className="py-4 px-4 text-white font-medium">{course.name}</td>
                            <td className="py-4 px-4 text-tu-text-secondary">{course.instructor}</td>
                            <td className="py-4 px-4 text-center text-tu-text-secondary">{course.credits}</td>
                            <td className="py-4 px-4 text-center text-tu-text-secondary">
                              {course.currentEnrollment}/{course.capacity}
                            </td>
                            <td className="py-4 px-4 text-center">{getStatusBadge(course.status)}</td>
                            <td className="py-4 px-4 text-center">
                              <Button
                                variant={buttonStatus.variant}
                                size="sm"
                                onClick={() => handleEnroll(course.id)}
                                disabled={buttonStatus.disabled}
                              >
                                {buttonStatus.text}
                              </Button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* My Enrollments Section */}
        <Card variant="glass">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="h-5 w-5 text-brand-purple" />
              <h2 className="text-xl font-semibold text-white">내 수강 목록</h2>
            </div>

            {enrollmentsLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 text-brand-purple animate-spin" />
              </div>
            ) : enrollmentsError ? (
              <div className="flex items-center gap-2 p-4 bg-red-500/10 rounded-xl text-red-400">
                <AlertCircle className="h-5 w-5" />
                <span>{enrollmentsError}</span>
              </div>
            ) : enrollments.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-tu-text-secondary mb-2">신청한 강의가 없습니다</p>
                <p className="text-sm text-white/40">위 목록에서 강의를 선택해 수강 신청하세요</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 px-4 text-tu-text-secondary font-medium text-sm">강의명</th>
                      <th className="text-left py-3 px-4 text-tu-text-secondary font-medium text-sm">교수명</th>
                      <th className="text-center py-3 px-4 text-tu-text-secondary font-medium text-sm">학점</th>
                      <th className="text-center py-3 px-4 text-tu-text-secondary font-medium text-sm">신청일</th>
                      <th className="text-center py-3 px-4 text-tu-text-secondary font-medium text-sm">취소</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrollments.map((enrollment) => (
                      <tr key={enrollment.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-4 px-4 text-white font-medium">{enrollment.course.name}</td>
                        <td className="py-4 px-4 text-tu-text-secondary">{enrollment.course.instructor}</td>
                        <td className="py-4 px-4 text-center text-tu-text-secondary">{enrollment.course.credits}</td>
                        <td className="py-4 px-4 text-center text-tu-text-secondary">
                          {new Date(enrollment.createdAt).toLocaleDateString('ko-KR')}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleCancel(enrollment.id, enrollment.course.name)}
                            disabled={actionLoading}
                          >
                            <X className="h-4 w-4 mr-1" />
                            취소
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </TULayout>
  );
};
