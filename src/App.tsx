import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { SessionTimeout } from './components/SessionTimeout';
import { SessionExpired } from './components/SessionExpired';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { PrivacyBanner } from './components/PrivacyBanner';
import { Footer } from './components/Footer';
import { QuotesSection } from './components/QuotesSection';
import { ERPModule } from './components/ERPModule';
import { WiseMindModule } from './components/WiseMindModule';
import { CalendarModule } from './components/CalendarModule';
import { ChatModule } from './components/ChatModule';
import { SmartGoals } from './components/SmartGoals';
import { ProfilePage } from './components/ProfilePage';
import { CommunityChat } from './components/CommunityChat';
import { AIAssistant } from './components/AIAssistant';
import { Reference } from './components/Reference';
import { Journal } from './components/Journal/Journal';
import { SignIn } from './components/SignIn';
import { AdminInviteManager } from './components/AdminInviteManager';
import { LogoPage } from './pages/LogoPage';
import { HomeCalendar } from './components/HomeCalendar';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
          {/* Show header only when not on sign in or session expired pages */}
          <Routes>
            <Route path="/signin" element={null} />
            <Route path="/session-expired" element={null} />
            <Route path="*" element={<Header />} />
          </Routes>
          
          {/* Session timeout warning */}
          <SessionTimeout />
          
          <Routes>
            <Route path="/signin" element={<SignIn />} />
            <Route path="/session-expired" element={<SessionExpired />} />
            <Route path="/brand-assets" element={<LogoPage />} />
            
            <Route path="/" element={
              <main>
                <Hero />
                <Features />
                <QuotesSection />
                <PrivacyBanner />
              </main>
            } />
            
            {/* Protected routes */}
            <Route path="/wise-mind" element={
              <ProtectedRoute>
                <WiseMindModule />
              </ProtectedRoute>
            } />
            
            <Route path="/erp" element={
              <ProtectedRoute>
                <ERPModule />
              </ProtectedRoute>
            } />
            
            <Route path="/chat" element={
              <ProtectedRoute>
                <ChatModule />
              </ProtectedRoute>
            } />
            
            <Route path="/calendar" element={
              <ProtectedRoute>
                <CalendarModule />
              </ProtectedRoute>
            } />
            
            <Route path="/goals" element={
              <ProtectedRoute>
                <SmartGoals />
              </ProtectedRoute>
            } />
            
            <Route path="/profile" element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } />
            
            <Route path="/community" element={
              <ProtectedRoute>
                <CommunityChat />
              </ProtectedRoute>
            } />
            
            <Route path="/reference" element={
              <ProtectedRoute>
                <Reference />
              </ProtectedRoute>
            } />
            
            <Route path="/journal" element={
              <ProtectedRoute>
                <Journal />
              </ProtectedRoute>
            } />
            
            <Route path="/admin/invites" element={
              <ProtectedRoute>
                <AdminInviteManager />
              </ProtectedRoute>
            } />
          </Routes>
          
          {/* Show footer only when not on sign in or session expired pages */}
          <Routes>
            <Route path="/signin" element={null} />
            <Route path="/session-expired" element={null} />
            <Route path="*" element={<Footer />} />
          </Routes>
          
          {/* Show AI Assistant only for authenticated users */}
          <Routes>
            <Route path="/signin" element={null} />
            <Route path="/session-expired" element={null} />
            <Route path="/" element={null} />
            <Route path="*" element={
              <ProtectedRoute>
                <AIAssistant />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;