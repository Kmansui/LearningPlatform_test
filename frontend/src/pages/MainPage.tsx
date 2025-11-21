import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { UserResponse } from '../types/user';
import './MainPage.css';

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

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="main-container">
      <nav className="navbar">
        <div className="navbar-brand">Learning Platform</div>
        <div className="navbar-menu">
          <span className="user-name">{user.name}님</span>
          <button onClick={handleLogout} className="btn-logout">
            로그아웃
          </button>
        </div>
      </nav>

      <div className="main-content">
        <div className="welcome-section">
          <h1>환영합니다, {user.name}님! 🎉</h1>
          <p className="welcome-message">
            Learning Platform에 오신 것을 환영합니다
          </p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="card-icon">📚</div>
            <h3>내 강의</h3>
            <p className="card-description">수강 중인 강의를 확인하세요</p>
            <button className="btn-card">강의 보기</button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">📝</div>
            <h3>학습 노트</h3>
            <p className="card-description">학습 내용을 정리하세요</p>
            <button className="btn-card">노트 작성</button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">📊</div>
            <h3>학습 통계</h3>
            <p className="card-description">학습 진행도를 확인하세요</p>
            <button className="btn-card">통계 보기</button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">⚙️</div>
            <h3>설정</h3>
            <p className="card-description">프로필을 관리하세요</p>
            <button className="btn-card">설정하기</button>
          </div>
        </div>

        <div className="user-info-section">
          <h2>내 정보</h2>
          <div className="info-card">
            <div className="info-row">
              <span className="info-label">이메일:</span>
              <span className="info-value">{user.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">상태:</span>
              <span className={`status-badge status-${user.status.toLowerCase()}`}>
                {user.status}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">가입일:</span>
              <span className="info-value">
                {new Date(user.createdAt).toLocaleDateString('ko-KR')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
