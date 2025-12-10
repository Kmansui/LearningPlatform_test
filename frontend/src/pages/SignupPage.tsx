import { useState, FormEvent, ChangeEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSignup } from '../hooks/useSignup';
import { User, Mail, Lock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button, Card, Input, Label, Badge } from '../components/common';
import type { CreateUserRequest } from '../types/user';

export const SignupPage = () => {
  const navigate = useNavigate();
  const { signup, loading, error, success, user } = useSignup();
  const [formData, setFormData] = useState<CreateUserRequest>({
    name: '',
    email: '',
    password: '',
  });

  const [validationErrors, setValidationErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (validationErrors[name as keyof typeof validationErrors]) {
      setValidationErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const validate = (): boolean => {
    const errors: typeof validationErrors = {};

    if (!formData.name.trim()) {
      errors.name = '이름을 입력해주세요';
    } else if (formData.name.length < 2 || formData.name.length > 50) {
      errors.name = '이름은 2~50자 사이여야 합니다';
    }

    if (!formData.email.trim()) {
      errors.email = '이메일을 입력해주세요';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = '올바른 이메일 형식이 아닙니다';
    } else if (formData.email.length > 100) {
      errors.email = '이메일은 100자 이하여야 합니다';
    }

    if (!formData.password) {
      errors.password = '비밀번호를 입력해주세요';
    } else if (formData.password.length < 8 || formData.password.length > 100) {
      errors.password = '비밀번호는 8~100자 사이여야 합니다';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    await signup(formData);
  };

  if (success && user) {
    return (
      <div className="min-h-screen bg-tu-bg flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-green/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-brand-cyan/20 rounded-full blur-3xl" />
        </div>

        <Card variant="glass" className="relative w-full max-w-md p-8 text-center">
          <div className="w-16 h-16 bg-brand-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="h-8 w-8 text-brand-green" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">회원가입 완료!</h2>
          <p className="text-tu-text-secondary mb-6">환영합니다, {user.name}님</p>

          <div className="glass rounded-xl p-4 mb-6 text-left space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-tu-text-secondary text-sm">이름</span>
              <span className="text-white">{user.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-tu-text-secondary text-sm">이메일</span>
              <span className="text-white">{user.email}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-tu-text-secondary text-sm">상태</span>
              <Badge variant="active">{user.status}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-tu-text-secondary text-sm">가입일</span>
              <span className="text-white">{new Date(user.createdAt).toLocaleDateString('ko-KR')}</span>
            </div>
          </div>

          <Button onClick={() => navigate('/login')} className="w-full">
            로그인하러 가기
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-tu-bg flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-purple/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-brand-blue/20 rounded-full blur-3xl" />
      </div>

      <Card variant="glass" className="relative w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">MZRUN</h1>
          <p className="text-tu-text-secondary">새로운 계정을 만들어보세요</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">이름</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
              <Input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={!!validationErrors.name}
                placeholder="홍길동"
                disabled={loading}
                className="pl-10"
              />
            </div>
            {validationErrors.name && (
              <p className="text-red-400 text-xs mt-1">{validationErrors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">이메일</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={!!validationErrors.email}
                placeholder="hong@example.com"
                disabled={loading}
                className="pl-10"
              />
            </div>
            {validationErrors.email && (
              <p className="text-red-400 text-xs mt-1">{validationErrors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">비밀번호</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
              <Input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                error={!!validationErrors.password}
                placeholder="8자 이상 입력하세요"
                disabled={loading}
                className="pl-10"
              />
            </div>
            {validationErrors.password && (
              <p className="text-red-400 text-xs mt-1">{validationErrors.password}</p>
            )}
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? '처리 중...' : '회원가입'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-tu-text-secondary">
          이미 계정이 있으신가요?{' '}
          <Link to="/login" className="text-brand-purple hover:text-brand-blue transition-colors">
            로그인
          </Link>
        </div>
      </Card>
    </div>
  );
};
