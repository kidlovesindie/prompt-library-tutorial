import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import PromptsPage from './pages/PromptsPage';
import ChartsPage from './pages/ChartsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* The default route will be the Prompts page */}
        <Route index element={<PromptsPage />} />
        {/* The route for the charts page */}
        <Route path="charts" element={<ChartsPage />} />
        {/* The route for a specific prompt remains, so bookmarks work */}
        <Route path="prompt/:promptId" element={<PromptsPage />} />
      </Route>
    </Routes>
  );
}