import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Header />
        <Routes>
          <Route path="/" element={
            <main>
              <Hero />
              <Features />
              <QuotesSection />
              <PrivacyBanner />
            </main>
          } />
          <Route path="/signin" element={<div>Sign In Page Coming Soon</div>} />
          <Route path="/wise-mind" element={<WiseMindModule />} />
          <Route path="/erp" element={<ERPModule />} />
          <Route path="/chat" element={<ChatModule />} />
          <Route path="/calendar" element={<CalendarModule />} />
          <Route path="/goals" element={<SmartGoals />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/community" element={<CommunityChat />} />
          <Route path="/reference" element={<Reference />} />
          <Route path="/journal" element={<Journal />} />
        </Routes>
        <Footer />
        <AIAssistant />
      </div>
    </Router>
  );
}

export default App;