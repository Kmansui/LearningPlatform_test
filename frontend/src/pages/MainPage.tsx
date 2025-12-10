import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, FileText, BarChart3, Settings, Mail, Calendar, Loader2 } from 'lucide-react';
import { TULayout } from '../components/layout';
import { Button, Card, CardContent, Badge } from '../components/common';
import type { UserResponse } from '../types/user';

const dashboardItems = [
  {
    icon: BookOpen,
    title: '수강 신청',
    description: '수강 가능한 과목을 확인하세요',
    action: '수강 신청하기',
    path: '/enrollment',
    color: 'brand-blue',
  },
  {
    icon: FileText,
    title: '학습 노트',
    description: '학습 내용을 정리하세요',
    action: '노트 작성',
    path: '/notes',
    color: 'brand-purple',
  },
  {
    icon: BarChart3,
    title: '학습 통계',
    description: '학습 진행도를 확인하세요',
    action: '통계 보기',
    path: '/stats',
    color: 'brand-cyan',
  },
  {
    icon: Settings,
    title: '설정',
    description: '프로필을 관리하세요',
    action: '설정하기',
    path: '/settings',
    color: 'brand-green',
  },
];

export const MainPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserResponse | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('accessToken');

    if (!storedUser || !token) {
      navigate('/login');
      return;
    }

    setUser(JSON.parse(storedUser));
  }, [navigate]);

  if (!user) {
    return (
      <div className="min-h-screen bg-tu-bg flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-brand-purple animate-spin" />
      </div>
    );
  }

  return (
    <TULayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            환영합니다, <span className="gradient-text">{user.name}</span>님!
          </h1>
          <p className="text-tu-text-secondary text-lg">
            Learning Platform에서 새로운 학습을 시작해보세요
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {dashboardItems.map((item) => (
            <Card
              key={item.title}
              variant="glass"
              className="group cursor-pointer"
              onClick={() => navigate(item.path)}
            >
              <CardContent className="p-6">
                <div
                  className={`w-12 h-12 rounded-xl bg-${item.color}/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <item.icon className={`h-6 w-6 text-${item.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-tu-text-secondary text-sm mb-4">{item.description}</p>
                <Button variant="outline" size="sm" className="w-full">
                  {item.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* User Info Section */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">내 정보</h2>
          <Card variant="glass">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-tu-text-secondary" />
                  <span className="text-tu-text-secondary">이메일</span>
                </div>
                <span className="text-white">{user.email}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 flex items-center justify-center text-tu-text-secondary">
                    <span className="text-sm">●</span>
                  </div>
                  <span className="text-tu-text-secondary">상태</span>
                </div>
                <Badge variant="active">{user.status}</Badge>
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-tu-text-secondary" />
                  <span className="text-tu-text-secondary">가입일</span>
                </div>
                <span className="text-white">
                  {new Date(user.createdAt).toLocaleDateString('ko-KR')}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </TULayout>
  );
};
