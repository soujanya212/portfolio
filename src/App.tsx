import { useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { EntryLoader } from './components/brand/EntryLoader';
import { ResumeDrawer } from './components/resume/ResumeDrawer';
import { ScrollProgressBar } from './components/ui/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

function AnimatedRoutes({ onOpenResume }: { onOpenResume: () => void }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage onOpenResume={onOpenResume} />} />
        <Route path="/work/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<HomePage onOpenResume={onOpenResume} />} />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="relative min-h-screen bg-void text-ink">
          {/* Subtle architectural grain overlay */}
          <div className="grain-overlay fixed inset-0 z-30" aria-hidden="true" />

          <EntryLoader />
          <ScrollProgressBar />
          <Navbar onOpenResume={() => setResumeOpen(true)} />

          <div className="relative z-10">
            <AnimatedRoutes onOpenResume={() => setResumeOpen(true)} />
          </div>

          <Footer />
          <ResumeDrawer open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
