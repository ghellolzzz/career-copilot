import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Applications from './pages/Applications.jsx';
import Checklist from './pages/Checklist.jsx';
import ResumeBot from './pages/ResumeBot.jsx';
import InterviewBot from './pages/InterviewBot.jsx';
import Settings from './pages/Settings.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Landing from './pages/Landing.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';

function getAuthState() {
  if (typeof window === 'undefined') return { isAuthed: false, isPro: false };
  const token = localStorage.getItem('access_token');
  return { isAuthed: Boolean(token), isPro: true };
}

function Protected({ children, proOnly = false }) {
  const location = useLocation();
  const authState = getAuthState();
  if (!authState.isAuthed) return <Navigate to="/login" state={{ from: location }} replace />;
  if (proOnly && !authState.isPro) return <Navigate to="/settings" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot" element={<ForgotPassword />} />
      <Route
        element={
          <Protected>
            <Layout />
          </Protected>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/checklist" element={<Checklist />} />
        <Route
          path="/bot/resume"
          element={
            <Protected proOnly>
              <ResumeBot />
            </Protected>
          }
        />
        <Route
          path="/bot/interview"
          element={
            <Protected proOnly>
              <InterviewBot />
            </Protected>
          }
        />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900">
      <div className="text-center space-y-4">
        <p className="text-3xl font-bold">404</p>
        <p>That page drifted into the void.</p>
        <Link className="text-primary font-semibold" to="/">
          Return home
        </Link>
      </div>
    </div>
  );
}
