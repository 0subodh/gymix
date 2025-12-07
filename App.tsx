import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import MembersList from './components/MembersList';
import FinancialCompliance from './components/FinancialCompliance';
import Schedule from './components/Schedule';
import AiAssistant from './components/AiAssistant';
import TrainerManagement from './components/TrainerManagement';
import Profile from './components/Profile';
import SupplementStore from './components/SupplementStore';
import WorkoutPlans from './components/WorkoutPlans';
import NutritionTracker from './components/NutritionTracker';

const App: React.FC = () => {
  // Global state to simulate the "Hybrid" nature (Offline/Online)
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [showAiAssistant, setShowAiAssistant] = useState<boolean>(false);
  const [language, setLanguage] = useState<string>('English');

  const toggleOffline = () => setIsOffline(prev => !prev);
  const toggleAi = () => setShowAiAssistant(prev => !prev);

  return (
    <HashRouter>
      <div className="relative min-h-screen bg-slate-50 flex flex-col md:flex-row">
        {/* Main Layout Wrapper */}
        <Layout isOffline={isOffline} toggleOffline={toggleOffline} toggleAi={toggleAi} language={language}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard isOffline={isOffline} />} />
            <Route path="/members" element={<MembersList isOffline={isOffline} />} />
            <Route path="/trainers" element={<TrainerManagement isOffline={isOffline} />} />
            <Route path="/store" element={<SupplementStore isOffline={isOffline} />} />
            <Route path="/workouts" element={<WorkoutPlans isOffline={isOffline} />} />
            <Route path="/nutrition" element={<NutritionTracker isOffline={isOffline} />} />
            <Route path="/financials" element={<FinancialCompliance isOffline={isOffline} />} />
            <Route path="/schedule" element={<Schedule isOffline={isOffline} />} />
            <Route path="/profile" element={<Profile isOffline={isOffline} language={language} setLanguage={setLanguage} />} />
          </Routes>
        </Layout>

        {/* Floating AI Assistant Panel */}
        {showAiAssistant && (
          <div className="fixed inset-y-0 right-0 z-50 w-full md:w-96 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out border-l border-slate-200">
            <AiAssistant onClose={() => setShowAiAssistant(false)} isOffline={isOffline} />
          </div>
        )}
      </div>
    </HashRouter>
  );
};

export default App;