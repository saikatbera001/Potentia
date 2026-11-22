import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboard from './pages/StudentDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import FacultyEvaluation from './pages/FacultyEvaluation';
import LogoDemo from './pages/LogoDemo';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
      {/* Student Routes */}
      <Route path="/student/dashboard" element={<StudentDashboard />} />
      
      {/* Faculty Routes */}
      <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
      <Route path="/faculty/evaluation" element={<FacultyEvaluation />} />

      {/* Brand / Logo Demo */}
      <Route path="/brand" element={<LogoDemo />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
