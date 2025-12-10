import { TrendingUp, Users, BookOpen, UserPlus } from 'lucide-react';
import { TOLayout } from '../../components/layout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/common';

const stats = [
  {
    title: '총 매출',
    value: '₩12,450,000',
    change: '+12.5%',
    icon: TrendingUp,
    color: 'brand-green',
  },
  {
    title: '활성 수강생',
    value: '1,234',
    change: '+8.2%',
    icon: Users,
    color: 'brand-purple',
  },
  {
    title: '총 강의 수',
    value: '48',
    change: '+3',
    icon: BookOpen,
    color: 'brand-blue',
  },
  {
    title: '신규 가입',
    value: '89',
    change: '+15.3%',
    icon: UserPlus,
    color: 'brand-cyan',
  },
];

export const DashboardPage = () => {
  return (
    <TOLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-white">대시보드</h1>
          <p className="text-to-text-secondary">운영 현황을 한눈에 확인하세요</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.title} variant="solid">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-to-text-secondary mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className={`text-sm text-${stat.color} mt-1`}>{stat.change}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-${stat.color}/20 flex items-center justify-center`}>
                    <stat.icon className={`h-6 w-6 text-${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card variant="solid">
            <CardHeader>
              <CardTitle>월별 매출 추이</CardTitle>
            </CardHeader>
            <CardContent className="h-64 flex items-center justify-center">
              <p className="text-to-text-secondary">차트 컴포넌트 영역</p>
            </CardContent>
          </Card>

          <Card variant="solid">
            <CardHeader>
              <CardTitle>카테고리별 수강생</CardTitle>
            </CardHeader>
            <CardContent className="h-64 flex items-center justify-center">
              <p className="text-to-text-secondary">차트 컴포넌트 영역</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card variant="solid">
          <CardHeader>
            <CardTitle>최근 활동</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-purple/20 flex items-center justify-center">
                      <Users className="h-4 w-4 text-brand-purple" />
                    </div>
                    <div>
                      <p className="text-white text-sm">새로운 수강 신청</p>
                      <p className="text-to-text-secondary text-xs">홍길동님이 "React 마스터" 강의를 신청했습니다</p>
                    </div>
                  </div>
                  <span className="text-to-text-secondary text-xs">5분 전</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </TOLayout>
  );
};
