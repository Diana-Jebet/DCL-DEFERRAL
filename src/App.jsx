import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Deferral from "./pages/Deferral";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Main Deferral Management Page */}
        <Route path="/" element={<Deferral />} />
      </Routes>
    </Router>
  );
}
