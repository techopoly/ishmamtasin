import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomePage from "./components/HomePage/HomePage";
import ResearchPage from "./components/ResearchPage/Researchpage";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import AwardsPage from "./components/AwardsPage/AwardsPage";
import StudentWorksPage from "./components/StudentWorksPage/StudentWorksPage";
import ProjectsPage from "./components/ProjectsPage/ProjectsPage";
import FilmingPage from "./components/FilmPage/FilmingPage";
import StartupPage from "./components/StartupPage/StartupPage";

function App() {
  return (
    <Router>
      <div>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/awards" element={<AwardsPage />} />
          <Route path="/thesis-mentorship" element={<StudentWorksPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/filming" element={<FilmingPage />} />
          <Route path="/startup" element={<StartupPage />} />
          {/* Add other routes as you create more pages */}
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
