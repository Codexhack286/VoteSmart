import { BrowserRouter, Routes, Route } from 'react-router-dom';

import AppLayout from './components/layout/AppLayout';
import Home from './pages/Home';
import AssistantPage from './pages/AssistantPage';
import FactCheckerPage from './pages/FactCheckerPage';
import TimelinePage from './pages/TimelinePage';
import MapPage from './pages/MapPage';
import QuizPage from './pages/QuizPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="assistant" element={<AssistantPage />} />
          <Route path="fact-checker" element={<FactCheckerPage />} />
          <Route path="timeline" element={<TimelinePage />} />
          <Route path="map" element={<MapPage />} />
          <Route path="quiz" element={<QuizPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
