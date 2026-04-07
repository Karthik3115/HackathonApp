import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Hackathons from './pages/Hackathons';
import TeamManagement from './pages/TeamManagement';
import Submission from './pages/Submission';
import Scoring from './pages/Scoring';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import JudgePortal from './pages/JudgePortal';
import Navbar from './components/Navbar';
import RealTimeNotifications from './components/RealTimeNotifications';

const PrivateRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="text-center py-20 animate-pulse font-bold text-gray-400 font-mono tracking-tighter">AUTHENTICATING...</div>;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  return children;
};

function App() {
  console.log('HackHearth App Rendering...');
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 text-gray-900">
          <Navbar />
          <RealTimeNotifications />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Hackathons />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/teams/:hackathonId"
                element={
                  <PrivateRoute roles={['Participant']}>
                    <TeamManagement />
                  </PrivateRoute>
                }
              />
              <Route
                path="/submit/:hackathonId"
                element={
                  <PrivateRoute roles={['Participant']}>
                    <Submission />
                  </PrivateRoute>
                }
              />
              <Route
                path="/score/:hackathonId"
                element={
                  <PrivateRoute roles={['Judge']}>
                    <Scoring />
                  </PrivateRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                }
              />
              <Route
                path="/judge-portal/:hackathonId"
                element={
                  <PrivateRoute roles={['Judge']}>
                    <JudgePortal />
                  </PrivateRoute>
                }
              />
              <Route path="/leaderboard/:hackathonId" element={<Leaderboard />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
