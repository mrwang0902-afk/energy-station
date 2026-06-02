import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Monitoring from './pages/Monitoring';
import AIAnalysis from './pages/AIAnalysis';
import Alerts from './pages/Alerts';
import EnergyReport from './pages/EnergyReport';
import Equipment from './pages/Equipment';
import Settings from './pages/Settings';

function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="monitoring" element={<Monitoring />} />
            <Route path="ai-analysis" element={<AIAnalysis />} />
            <Route path="alerts" element={<Alerts />} />
            <Route path="energy-report" element={<EnergyReport />} />
            <Route path="equipment" element={<Equipment />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </HashRouter>
    </ThemeProvider>
  );
}

export default App;
