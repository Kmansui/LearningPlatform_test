import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Bell, User, LogOut } from 'lucide-react';
import { Button } from '../common';

interface TULayoutProps {
  children?: React.ReactNode;
}

export function TULayout({ children }: TULayoutProps) {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('accessToken');

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-tu-bg text-tu-text">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold gradient-text">MZRUN</span>
            </Link>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                <input
                  type="text"
                  placeholder="강의 검색..."
                  className="w-full h-10 pl-10 pr-4 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-brand-purple"
                />
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex items-center space-x-2">
              {isLoggedIn ? (
                <>
                  <Button variant="ghost" size="icon">
                    <ShoppingCart className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Bell className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => navigate('/mypage')}>
                    <User className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={handleLogout}>
                    <LogOut className="h-5 w-5" />
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" onClick={() => navigate('/login')}>
                    로그인
                  </Button>
                  <Button variant="primary" onClick={() => navigate('/signup')}>
                    회원가입
                  </Button>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children || <Outlet />}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-tu-text-secondary">
              © 2024 MZRUN. All rights reserved.
            </div>
            <nav className="flex space-x-6 text-sm text-tu-text-secondary">
              <Link to="/terms" className="hover:text-white transition-colors">
                이용약관
              </Link>
              <Link to="/privacy" className="hover:text-white transition-colors">
                개인정보처리방침
              </Link>
              <Link to="/contact" className="hover:text-white transition-colors">
                문의하기
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
