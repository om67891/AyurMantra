import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Layout from './components/common/Layout'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Questionnaire from './pages/Questionnaire'
import FoodDatabase from './pages/FoodDatabase'
import DietChartPage from './pages/DietChartPage'
import SeasonalTipsPage from './pages/SeasonalTipsPage'
import Settings from './pages/Settings'
import DoctorPortal from './pages/DoctorPortal'
import { useState, useEffect } from 'react'

function App() {
  // Mock authentication state - will be replaced with AuthContext in future phase
  const [isAuthenticated] = useState(true);
  const [userRole] = useState('patient');
  
  // Prakriti assessment state management
  const [prakritiStatus, setPrakritiStatus] = useState(() => {
    const savedStatus = localStorage.getItem('prakritiStatus');
    return savedStatus || 'not_started';
  });
  
  const [userPrakriti, setUserPrakriti] = useState(() => {
    const savedPrakriti = localStorage.getItem('userPrakriti');
    return savedPrakriti || null;
  });

  useEffect(() => {
    localStorage.setItem('prakritiStatus', prakritiStatus);
    if (userPrakriti) {
      localStorage.setItem('userPrakriti', userPrakriti);
    }
  }, [prakritiStatus, userPrakriti]);

  const handlePrakritiComplete = (prakritiResult) => {
    setPrakritiStatus('completed');
    setUserPrakriti(prakritiResult);
  };

  const handleSkipPrakriti = () => {
    setPrakritiStatus('skipped');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {isAuthenticated ? (
          <Route path="/" element={
            <Layout 
              userRole={userRole} 
              prakritiStatus={prakritiStatus}
              userPrakriti={userPrakriti}
              onSkipPrakriti={handleSkipPrakriti}
            />
          }>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={
              <Dashboard 
                prakritiStatus={prakritiStatus}
                userPrakriti={userPrakriti}
                onSkipPrakriti={handleSkipPrakriti}
              />
            } />
            <Route path="questionnaire" element={
              prakritiStatus === 'completed' ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Questionnaire 
                  prakritiStatus={prakritiStatus}
                  onComplete={handlePrakritiComplete}
                  onSkip={handleSkipPrakriti}
                />
              )
            } />
            <Route path="food-database" element={<FoodDatabase />} />
            <Route path="diet-chart" element={<DietChartPage />} />
            <Route path="seasonal-tips" element={<SeasonalTipsPage />} />
            <Route path="settings" element={<Settings />} />
            <Route path="doctor" element={<DoctorPortal />} />
          </Route>
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </div>
  )
}

export default App