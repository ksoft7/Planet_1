import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense } from 'react';
import "@fontsource/inter";
import { Navigation } from './components/Navigation';
import { HomePage } from './pages/HomePage';
import { PlanetsPage } from './pages/PlanetsPage';
import { PlanetDetailPage } from './pages/PlanetDetailPage';
import { QuizPage } from './pages/QuizPage';
import { AboutPage } from './pages/AboutPage';

function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-slate-950 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white/60 text-sm tracking-wider">LOADING COSMOS...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-white">
        <Navigation />
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/planets" element={<PlanetsPage />} />
            <Route path="/planet/:planetId" element={<PlanetDetailPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
