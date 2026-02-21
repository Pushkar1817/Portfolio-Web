/* eslint-disable no-unused-vars */
import React, { useState, useContext } from "react";
import { ThemeContext } from "../App.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Code, Star, Trophy, GraduationCap, Mail, Sun, Moon } from "lucide-react";

const navLinks = [
  { icon: <Home />, name: "Home", href: "#home" },
  { icon: <Code />, name: "TechStack", href: "#skills" },
  { icon: <Star />, name: "Projects", href: "#projects" },
  { icon: <Trophy />, name: "Stats", href: "#stats" },
  { icon: <GraduationCap />, name: "Education", href: "#education" },
  { icon: <Mail />, name: "Contact", href: "#contact" },
];

const EnhancedNavbar = () => {
  const [hovered, setHovered] = useState(null);
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <aside 
      className={`fixed z-[100] flex items-center justify-between backdrop-blur-2xl transition-all duration-500
        /* SHARED STYLES */
        border shadow-2xl
        /* MOBILE: Floating Top Bar */
        top-4 left-4 right-4 h-16 flex-row px-4 rounded-2xl
        /* DESKTOP: Floating Left Sidebar */
        md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-6 md:right-auto md:w-20 md:h-[90vh] md:max-h-[800px] md:flex-col md:px-0 md:py-8 md:rounded-3xl
        ${isDarkMode 
          ? "bg-black/40 border-white/10 shadow-black/50" 
          : "bg-white/60 border-slate-200 shadow-slate-200/50"
        }`}
    >
      
      {/* 🚀 LOGO SECTION */}
      <div className="flex justify-center items-center shrink-0 md:mb-8">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className={`relative group p-0.5 rounded-xl md:rounded-2xl bg-gradient-to-tr ${
            isDarkMode ? "from-orange-600 to-yellow-400" : "from-blue-600 to-indigo-400"
          }`}
        >
          <div className={`rounded-[10px] md:rounded-[14px] px-3 py-1.5 md:px-4 md:py-2 transition-colors duration-500 ${
            isDarkMode ? "bg-black" : "bg-white"
          }`}>
            <h1 className={`text-sm md:text-xl font-black tracking-tighter ${
              isDarkMode ? "text-white" : "text-slate-900"
            }`}>
              PY<span className={isDarkMode ? "text-orange-500" : "text-blue-600"}>.</span>
            </h1>
          </div>
          {/* Outer Glow */}
          <div className={`absolute inset-0 blur-xl group-hover:opacity-100 opacity-0 transition-all -z-10 ${
            isDarkMode ? "bg-orange-500/30" : "bg-blue-500/20"
          }`} />
        </motion.div>
      </div>

      {/* 🧭 NAVIGATION LINKS */}
      <ul className="flex flex-row items-center gap-1 sm:gap-2 md:gap-6 flex-1 justify-end md:justify-center md:flex-col overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {navLinks.map((link) => {
          const isHovered = hovered === link.name;
          
          return (
            <li key={link.name} className="relative flex justify-center items-center group">
              <motion.a
                href={link.href}
                onMouseEnter={() => setHovered(link.name)}
                onMouseLeave={() => setHovered(null)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.9 }}
                className={`relative z-10 p-2.5 sm:p-3 rounded-xl md:rounded-2xl transition-all duration-300 flex items-center justify-center
                  ${isHovered 
                    ? (isDarkMode 
                        ? "text-orange-400 bg-orange-500/10 border-orange-500/20 shadow-[0_0_20px_rgba(249,115,22,0.2)]" 
                        : "text-blue-600 bg-blue-50 border-blue-100 shadow-[0_0_20px_rgba(37,99,235,0.1)]") 
                    : (isDarkMode ? "text-white/50 hover:text-white" : "text-slate-400 hover:text-slate-900")
                  }`}
              >
                <div className="w-5 h-5 md:w-6 md:h-6 flex items-center justify-center">
                  {React.cloneElement(link.icon, { strokeWidth: 1.5 })}
                </div>

                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      layoutId="nav-glow"
                      className={`absolute inset-0 blur-md rounded-2xl -z-10 ${
                        isDarkMode ? "bg-orange-500/10" : "bg-blue-500/5"
                      }`}
                    />
                  )}
                </AnimatePresence>
              </motion.a>

              {/* 🏷️ DESKTOP TOOLTIP */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="absolute hidden md:block left-full ml-6 pointer-events-none"
                  >
                    <div className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-lg shadow-2xl border backdrop-blur-md whitespace-nowrap ${
                      isDarkMode 
                        ? "bg-zinc-900 border-white/10 text-white" 
                        : "bg-white border-slate-200 text-slate-800"
                    }`}>
                      {link.name}
                      <div className={`absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 rotate-45 border-l border-b ${
                        isDarkMode ? "bg-zinc-900 border-white/10" : "bg-white border-slate-200"
                      }`} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {/* ⚡ BOTTOM DECORATION */}
      <div className={`hidden md:flex flex-col items-center gap-4 transition-opacity md:mt-4 ${
        isDarkMode ? "opacity-40 hover:opacity-100" : "opacity-20 hover:opacity-60"
      }`}>
        <div className={`w-[1px] h-12 bg-gradient-to-b from-transparent to-transparent ${
          isDarkMode ? "via-white/50" : "via-slate-400"
        }`} />
        <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${
          isDarkMode ? "bg-orange-500" : "bg-blue-600"
        }`} />
      </div>

    </aside>
  );
};

export default EnhancedNavbar;