import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import AppHeader from './components/AppHeader';
import { setLang } from './lib/i18n';
import { useSettings } from './lib/settings';
import { stopSpeaking } from './lib/speech';

import HomePage from './features/home/HomePage';
import HangulPage from './features/hangul/HangulPage';
import PhrasebookPage from './features/phrasebook/PhrasebookPage';
import CategoryPage from './features/phrasebook/CategoryPage';
import FlashcardsPage from './features/flashcards/FlashcardsPage';
import PlanPage from './features/plan/PlanPage';
import PracticePage from './features/voice/PracticePage';
import ListeningMode from './features/voice/ListeningMode';
import NumberGamePage from './features/games/NumberGamePage';
import LiveTranslatePage from './features/live/LiveTranslatePage';
import TranscriptsPage from './features/live/TranscriptsPage';
import EmergencyPage from './features/emergency/EmergencyPage';
import DialectPage from './features/dialect/DialectPage';
import FoodCheckerPage from './features/life/FoodCheckerPage';
import GarbagePage from './features/life/GarbagePage';
import TemplatesPage from './features/life/TemplatesPage';
import MorePage from './features/more/MorePage';
import SettingsPage from './features/settings/SettingsPage';
import TimePage from './features/time/TimePage';
import AcademicPage from './features/academic/AcademicPage';
import EmailPage from './features/academic/EmailPage';
import PythonPage from './features/academic/PythonPage';
import IotPage from './features/academic/IotPage';
import ReadingPage from './features/academic/ReadingPage';
import LabCulturePage from './features/academic/LabCulturePage';
import CustomSectionPage from './features/academic/CustomSectionPage';
import MoneyPage from './features/money/MoneyPage';
import ScholarshipPage from './features/money/ScholarshipPage';
import BudgetPage from './features/money/BudgetPage';
import ConverterPage from './features/money/ConverterPage';
import CashPlanPage from './features/money/CashPlanPage';
import SetupPage from './features/money/SetupPage';
import AppsPage from './features/money/AppsPage';

export default function App() {
  const [settings] = useSettings();
  const { pathname } = useLocation();
  // Children render er age bhasha thik kore rakhi (t()/tx() eta pore)
  setLang(settings.lang);

  useEffect(() => {
    document.documentElement.lang = settings.lang;
  }, [settings.lang]);

  useEffect(() => {
    document.documentElement.dataset.font = settings.fontSize;
  }, [settings.fontSize]);

  // Theme: auto hole attribute thake na, CSS nije phone er dark/light dhore
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'auto') delete root.dataset.theme;
    else root.dataset.theme = settings.theme;
    const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg || '#cfeaff');
  }, [settings.theme]);

  // Page change hole: upore scroll, bola bondho
  useEffect(() => {
    window.scrollTo(0, 0);
    stopSpeaking();
  }, [pathname]);

  return (
    // Bhasha bodlale puro app notun kore mount: shob lekha notun bhashay
    <div className="app" key={settings.lang}>
      <AppHeader />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hangul" element={<HangulPage />} />
          <Route path="/phrases" element={<PhrasebookPage />} />
          <Route path="/phrases/:categoryId" element={<CategoryPage />} />
          <Route path="/cards" element={<FlashcardsPage />} />
          <Route path="/live" element={<LiveTranslatePage />} />
          <Route path="/live/transcripts" element={<TranscriptsPage />} />
          <Route path="/more" element={<MorePage />} />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/listen/:categoryId" element={<ListeningMode />} />
          <Route path="/numbers" element={<NumberGamePage />} />
          <Route path="/emergency" element={<EmergencyPage />} />
          <Route path="/dialect" element={<DialectPage />} />
          {/* Purono "First 30 Days" ekhon Money & Setup → Arrival Setup e */}
          <Route path="/checklist" element={<Navigate to="/money/setup" replace />} />
          <Route path="/food" element={<FoodCheckerPage />} />
          <Route path="/garbage" element={<GarbagePage />} />
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/time" element={<TimePage />} />
          <Route path="/academic" element={<AcademicPage />} />
          <Route path="/academic/email" element={<EmailPage />} />
          <Route path="/academic/python" element={<PythonPage />} />
          <Route path="/academic/iot" element={<IotPage />} />
          <Route path="/academic/reading" element={<ReadingPage />} />
          <Route path="/academic/lab" element={<LabCulturePage />} />
          <Route path="/academic/s/:sectionId" element={<CustomSectionPage />} />
          <Route path="/money" element={<MoneyPage />} />
          <Route path="/money/scholarship" element={<ScholarshipPage />} />
          <Route path="/money/budget" element={<BudgetPage />} />
          <Route path="/money/converter" element={<ConverterPage />} />
          <Route path="/money/cash" element={<CashPlanPage />} />
          <Route path="/money/setup" element={<SetupPage />} />
          <Route path="/money/apps" element={<AppsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}
