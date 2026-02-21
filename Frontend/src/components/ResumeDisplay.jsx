/* eslint-disable no-unused-vars */
import React, { useMemo, useState, useContext } from "react";
import{ThemeContext} from "../App.jsx";
import { motion } from "framer-motion";
import { Sun, Moon, FileText, Download } from "lucide-react";

// --- 🌟 THEMED FALLING STAR BACKGROUND COMPONENT ---
const FallingStars = ({ isDarkMode }) => {
  if(!isDarkMode) return null;
  const particles = useMemo(() => 
    Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 10,
      size: Math.random() * 2 + 1,
    })), []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full bg-gradient-to-b transparent ${
            isDarkMode ? "from-orange-500" : "from-blue-400"
          }`}
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 15,
            opacity: isDarkMode ? 0.35 : 0.15,
          }}
          initial={{ y: -100 }}
          animate={{ y: "110vh" }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
};

const ResumePage = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  return (
    <section
      className={`relative py-20 md:py-28 px-4 sm:px-6 overflow-hidden min-h-screen flex flex-col justify-center transition-colors duration-500 ${
        isDarkMode ? "bg-black text-white" : "bg-white text-slate-900"
      }`}
      id="resume"
    >

      <FallingStars isDarkMode={isDarkMode} />

      {/* Static gradient overlay */}
      <div className={`absolute inset-0 animate-pulse pointer-events-none transition-opacity duration-700 ${
        isDarkMode 
          ? "bg-[radial-gradient(circle_at_top,rgba(255,140,0,0.12),transparent_60%)]" 
          : "bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.06),transparent_60%)]"
      }`} />

      <div className="max-w-4xl mx-auto relative z-10 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent mb-4 md:mb-6 ${
            isDarkMode ? "bg-gradient-to-r from-orange-400 to-orange-600" : "bg-gradient-to-r from-blue-600 to-blue-800"
          }`}>
            My Resume
          </h2>
          <p className={`max-w-2xl mx-auto text-base md:text-lg leading-relaxed px-2 transition-colors ${
            isDarkMode ? "text-white/70" : "text-slate-600"
          }`}>
            Here’s a detailed overview of my skills, projects, and experiences.  
            Click below to view or download my resume.
          </p>
        </motion.div>

        {/* Resume Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`group relative block rounded-3xl overflow-hidden border backdrop-blur-xl transition-all duration-500 p-6 sm:p-10 md:p-12 text-center ${
            isDarkMode 
              ? "bg-white/5 border-white/10 hover:border-orange-400/60 hover:shadow-[0_25px_70px_rgba(255,140,0,0.3)]" 
              : "bg-slate-50 border-slate-200 shadow-sm hover:border-blue-400/50 hover:shadow-[0_25px_70px_rgba(37,99,235,0.1)]"
          } hover:-translate-y-2 md:hover:-translate-y-3`}
        >
          {/* Resume Preview Image container */}
          <div className="mb-6 md:mb-8 relative flex justify-center">
            {/* Glow effect behind preview */}
            <div className={`absolute inset-0 blur-2xl rounded-full scale-75 transition-all duration-500 ${
              isDarkMode ? "bg-orange-500/10 group-hover:bg-orange-500/20" : "bg-blue-500/5 group-hover:bg-blue-500/15"
            }`} />
            
            <div className="relative">
              <img
                src="./src/images/resume_preview.png" 
                alt="Resume Preview"
                className={`w-48 sm:w-64 mx-auto rounded-lg shadow-lg object-cover border transition-all duration-500 group-hover:scale-[1.02] ${
                  isDarkMode ? "border-white/10 group-hover:border-orange-400/40" : "border-slate-300 group-hover:border-blue-400/40"
                }`}
              />
              {/* Overlay Icon on Hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20">
                  <FileText className={isDarkMode ? "text-orange-400" : "text-blue-600"} size={32} />
                </div>
              </div>
            </div>
          </div>

          <h3 className={`text-xl md:text-2xl font-bold mb-3 md:mb-4 transition-colors duration-300 ${
            isDarkMode ? "text-white group-hover:text-orange-300" : "text-slate-900 group-hover:text-blue-600"
          }`}>
            Download or View My Resume
          </h3>
          <p className={`text-sm md:text-base mb-6 md:mb-8 max-w-md mx-auto ${
            isDarkMode ? "text-white/70" : "text-slate-500"
          }`}>
            The PDF includes a complete breakdown of my technical stack, key academic projects, and professional background.
          </p>

          <a
            href={"./src/images/resume.pdf"}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 rounded-2xl border-2 transition-all duration-400 font-semibold text-base md:text-lg tracking-wide ${
              isDarkMode 
                ? "border-orange-500/30 bg-white/5 text-orange-400 hover:bg-orange-500/10 hover:border-orange-400/50 hover:shadow-[0_15px_40px_rgba(255,140,0,0.25)]" 
                : "border-blue-500/30 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:border-blue-500/50 hover:shadow-[0_15px_40px_rgba(37,99,235,0.15)]"
            }`}
          >
            <Download size={20} />
            View / Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumePage;