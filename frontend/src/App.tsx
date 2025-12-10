import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SignupPage } from './pages/SignupPage';
import { LoginPage } from './pages/LoginPage';
import { MainPage } from './pages/MainPage';
import { EnrollmentPage } from './pages/EnrollmentPage';
import { CoursesPage } from './pages/CoursesPage';
import { DashboardPage } from './pages/admin/DashboardPage';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* TU (Tenant User) Routes */}
        <Route path="/main" element={<MainPage />} />
        <Route path="/enrollment" element={<EnrollmentPage />} />
        <Route path="/courses" element={<CoursesPage />} />

        {/* TO (Tenant Operator) Routes */}
        <Route path="/admin" element={<DashboardPage />} />
        <Route path="/admin/courses" element={<DashboardPage />} />
        <Route path="/admin/sessions" element={<DashboardPage />} />
        <Route path="/admin/students" element={<DashboardPage />} />
        <Route path="/admin/settings" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
