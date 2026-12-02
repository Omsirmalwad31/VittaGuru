import { Routes, Route } from 'react-router-dom';
import AccessibilityPanel from './components/AccessibilityPanel';
import PrivacyBanner from './components/PrivacyBanner';
import HelpFab from './components/HelpFab';
import MobileBottomNav from './components/layout/MobileBottomNav';
import Header from './components/layout/Header';
import PageWrapper from './components/layout/PageWrapper';
import Landing from './pages/Landing';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import ThreatDetector from './pages/ThreatDetector';
import Education from './pages/Education';
import MoneyTools from './pages/MoneyTools';
import SchemeFinder from './pages/SchemeFinder';
import ExpenseTracker from './pages/ExpenseTracker';

function App() {
  return (
    <>
      {/* Background mesh */}
      <div className="mesh-bg" aria-hidden="true" />

      {/* Skip to content */}
      <Header />
      <AccessibilityPanel />
      <PrivacyBanner />
      <HelpFab />
      <MobileBottomNav />

      {/* Live region for screen reader announcements */}
      <div
        className="live-region"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        id="announcements"
      />

      <main id="main-content" className="page" role="main">
        <PageWrapper>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/threat" element={<ThreatDetector />} />
            <Route path="/learn" element={<Education />} />
            <Route path="/tools" element={<MoneyTools />} />
            <Route path="/schemes" element={<SchemeFinder />} />
            <Route path="/expenses" element={<ExpenseTracker />} />
          </Routes>
        </PageWrapper>
      </main>
    </>
  );
}

export default App;
