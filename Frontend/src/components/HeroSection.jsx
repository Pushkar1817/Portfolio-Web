/* eslint-disable no-unused-vars */
import React, { useMemo, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion"; // Using motion/react for latest features
import { Sparkles, Unlock, Lock, Zap, FileText } from "lucide-react"; 
import { ThemeContext } from "../App";

/* ================= DATA ================= */
const staticData = {
  profileImage: "https://static.vecteezy.com/system/resources/thumbnails/032/176/191/small/business-avatar-profile-black-icon-man-of-user-symbol-in-trendy-flat-style-isolated-on-male-profile-people-diverse-face-for-social-network-or-web-vector.jpg",
  profileName: "Pushkar Yewale",
  profileTitle: "Full Stack Developer",
  tagline: "I build fast, scalable & beautiful web experiences.",
  email: "pushkaryewale1817@gmail.com",
};

/* ================= 🌟 THEMED STAR BACKGROUND ================= */
const StarBackground = ({ isDarkMode }) => {
  if (isDarkMode === false) {
    return null;
  }
  const particles = useMemo(() => 
    Array.from({ length: 40 }).map((_, i) => ({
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
          className="absolute rounded-full bg-gradient-to-b transparent from-orange-500"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 15,
            opacity: 0.4,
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

/* ================= MAIN COMPONENT ================= */
const HomeSection = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  // Dynamic Theme Classes
  const theme = {
    bg: isDarkMode ? "bg-black" : "bg-white",
    text: isDarkMode ? "text-white" : "text-slate-900",
    textMuted: isDarkMode ? "text-white/70" : "text-slate-600",
    accentText: isDarkMode ? "text-orange-400" : "text-blue-600",
    primaryBtn: isDarkMode ? "bg-orange-500 text-black" : "bg-blue-600 text-white",
    secondaryBtn: isDarkMode ? "border-orange-400 text-orange-400 hover:bg-orange-500/10" : "border-blue-500 text-blue-600 hover:bg-blue-500/10",
    gradient: isDarkMode 
      ? "from-orange-400 via-orange-500 to-yellow-400" 
      : "from-blue-600 via-blue-500 to-cyan-500",
    glow: isDarkMode ? "bg-orange-500/20" : "bg-blue-500/10",
    imgBorder: isDarkMode ? "border-orange-400 shadow-[0_0_60px_rgba(255,140,0,0.6)]" : "border-blue-500 shadow-[0_0_60px_rgba(37,99,235,0.3)]",
    scrollIcon: isDarkMode ? "border-white/40" : "border-slate-400",
    scrollDot: isDarkMode ? "bg-white/60" : "bg-blue-500"
  };

  return (
    <section className={`relative ${theme.bg} ${theme.text} min-h-screen flex items-center px-6 py-16 md:py-24 overflow-hidden transition-colors duration-700`} id="home">
      
{/* 🪄 MAGIC BOOM EFFECT WITH SYMBOL */}
      <AnimatePresence mode="wait">
        <motion.div
          key={isDarkMode ? "unlock-boom" : "lock-boom"}
          className="absolute top-24 right-6 z-[55] flex items-center justify-center"
        >
          {/* Expanding Circle */}
          <motion.div
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 10, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`absolute w-32 h-32 rounded-full blur-[80px] ${
              isDarkMode ? "bg-orange-500/60" : "bg-blue-400/60"
            }`}
          />
          
          {/* 💥 Boom Icon Symbol */}
          <motion.div
            initial={{ scale: 0, rotate: -45, opacity: 1 }}
            animate={{ scale: 3, rotate: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: "backOut" }}
          >
            <Zap className={isDarkMode ? "text-orange-400" : "text-blue-500"} fill="currentColor" size={40} />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* 🔘 THEME TOGGLE BUTTON */}
      <button 
        onClick={toggleTheme}
        className="absolute top-24 right-6 z-[60] p-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 hover:scale-110 active:scale-95 transition-all shadow-xl group"
      >
        <motion.div
          initial={false}
          animate={{ rotate: isDarkMode ? 360 : 0, scale: [1, 1.2, 1] }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          {isDarkMode ? <Unlock className="text-orange-400" size={24} /> : <Lock className="text-blue-600" size={24} />}
        </motion.div>
        <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity" />
      </button>

      <StarBackground isDarkMode={isDarkMode} />

      {/* 🌌 Background Atmosphere */}
      <motion.div
        key={isDarkMode ? 'dark-glow' : 'light-glow'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className={`absolute inset-0 z-10 pointer-events-none ${
          isDarkMode 
            ? "bg-[radial-gradient(circle_at_top,rgba(255,140,0,0.18),transparent_60%)]" 
            : "bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.1),transparent_60%)]"
        }`}
      />
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-20 pb-16 lg:pb-0">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="space-y-6 md:space-y-8 order-2 lg:order-1 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`inline-block text-sm font-medium ${isDarkMode ? "text-green-400" : "text-green-600"}`}
          >
            ● Available for work
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight"
          >
            Hi, I'm{" "}
            <span className={`bg-gradient-to-r ${theme.gradient} bg-clip-text text-transparent block sm:inline`}>
              {staticData.profileName}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className={`text-base sm:text-lg ${theme.textMuted} max-w-xl leading-relaxed`}
          >
            {staticData.tagline} A passionate{" "}
            <span className={`${theme.accentText} font-semibold`}>
              {staticData.profileTitle}
            </span>
            , focused on performance, animations, and modern UI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start"
          >
            <a
              href={`mailto:${staticData.email}`}
              className={`group relative px-6 py-3 sm:px-8 text-sm sm:text-base rounded-full ${theme.primaryBtn} font-semibold overflow-hidden text-center transition-all`}
            >
              <span className="relative z-10">Contact Me</span>
              <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition" />
            </a>

            <a
              href="#projects"
              className={`px-6 py-3 sm:px-8 text-sm sm:text-base rounded-full border ${theme.secondaryBtn} transition text-center`}
            >
              View Projects
            </a>
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`px-8 py-3 rounded-full border ${theme.secondaryBtn} transition-all hover:scale-105 text-center`}
            >
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center order-1 lg:order-2 mt-10 lg:mt-0"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className={`absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full border transition-colors ${isDarkMode ? "border-orange-500/30" : "border-blue-500/30"}`}
          />

          <div className={`absolute w-60 h-60 sm:w-72 sm:h-72 blur-2xl rounded-full transition-colors ${theme.glow}`} />

          <motion.img
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            src={staticData.profileImage}
            alt="profile"
            className={`relative w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full object-cover border-4 transition-all duration-500 ${theme.imgBorder}`}
          />
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 hidden sm:flex"
      >
        <span className={`text-xs tracking-widest ${isDarkMode ? "text-white/50" : "text-slate-400"}`}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className={`w-5 h-9 border rounded-full flex justify-center ${theme.scrollIcon}`}
        >
          <div className={`w-1 h-2 rounded-full mt-1 ${theme.scrollDot}`} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HomeSection;