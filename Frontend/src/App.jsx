/* eslint-disable no-unused-vars */
import React, { useState, createContext } from "react";
import EducationalSection from "./components/EducationalSection.jsx";
import ProjectList from "./components/ProjectList.jsx";
import HeroSection from "./components/HeroSection.jsx";
import TechStackSection from "./components/TechStackSection.jsx";
import Navbar from "./components/Navbar.jsx";
import ContactSection from "./components/ContactSection.jsx";
import CodingStats from "./components/CodingStats.jsx";
import ResumeDisplay from "./components/ResumeDisplay.jsx";
import { BrowserRouter as Router } from "react-router-dom";

// 1. Create and EXPORT the Context so other components can import it
export const ThemeContext = createContext();

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  return (
    // 2. Provide the state and the toggle function to the whole app
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      <Router>
        {/* Transition duration maintained at 500ms as requested */}
        <div className={`transition-all duration-500 min-h-screen ${isDarkMode ? "bg-black" : "bg-white"}`}>
          <Navbar />
          <HeroSection />
          <TechStackSection />
          <ProjectList />
          <CodingStats />
          <EducationalSection />
          <ResumeDisplay />
          <ContactSection />
        </div>
      </Router>
    </ThemeContext.Provider>
  );
}

export default App;