import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage.jsx";
import ScannerPage from "./pages/ScannerPage.jsx";
import ScanHistoryPage from "./pages/ScanHistoryPage.jsx";
import { Toaster } from "sonner";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/scanner" element={<ScannerPage />} />
        <Route path="/history" element={<ScanHistoryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster richColors position="top-right" />
    </Router>
  );
}

export default App;