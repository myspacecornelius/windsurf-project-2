import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import NavbarEnhanced from './components/NavbarEnhanced';
import AICoachPage from './pages/AICoachPage';
import BluesRockTabGenerator from './pages/BluesRockTabGenerator';
import ChordsPage from './pages/ChordsPage';
import CommunityPage from './pages/CommunityPage';
import FretboardExplorerPage from './pages/FretboardExplorerPage';
import HomePage from './pages/HomePage';
import LearningPlanPage from './pages/LearningPlanPage';
import LessonsPage from './pages/LessonsPage';
import LibraryPage from './pages/LibraryPage';
import MetronomePage from './pages/MetronomePage';
import OnboardingPage from './pages/OnboardingPage';
import PracticeSessionPage from './pages/PracticeSessionPage';
import PracticeToolsPage from './pages/PracticeToolsPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import TabsPage from './pages/TabsPage';
import WorkspacePage from './pages/WorkspacePage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-900">
        <NavbarEnhanced />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tabs" element={<TabsPage />} />
            <Route path="/chords" element={<ChordsPage />} />
            <Route path="/chords/fretboard" element={<FretboardExplorerPage />} />
            <Route path="/lessons" element={<LessonsPage />} />
            <Route path="/ai-coach" element={<AICoachPage />} />
            <Route path="/practice-tools" element={<PracticeToolsPage />} />
            <Route path="/practice-tools/metronome" element={<MetronomePage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/learning-plan" element={<LearningPlanPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/workspace" element={<WorkspacePage />} />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/practice-session" element={<PracticeSessionPage />} />
            <Route path="/blues-rock-generator" element={<BluesRockTabGenerator />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App
