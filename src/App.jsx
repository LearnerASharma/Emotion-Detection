import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FaceAnalysis from "./pages/FaceAnalysis";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FaceAnalysis />} />
      </Routes>
    </Router>
  );
}

export default App;
