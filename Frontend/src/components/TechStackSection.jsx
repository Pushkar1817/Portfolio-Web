/* eslint-disable react-hooks/purity */
/* eslint-disable no-unused-vars */
import React, { useMemo, useState, useContext} from "react";
import { ThemeContext } from "../App.jsx";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

// --- 1. Particle Background Component ---
const ParticleBackground = ({ isDarkMode }) => {
  if(!isDarkMode){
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
          className={`absolute rounded-full bg-gradient-to-b transparent ${
            isDarkMode ? "from-orange-500" : "from-blue-400"
          }`}
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 15,
            opacity: isDarkMode ? 0.4 : 0.2,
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

// --- 2. Helper Components ---

const Logo = ({ src, alt, isDarkMode }) => {
  // In light mode, we remove "/white" from SimpleIcons URLs to get the colored brand version
  const themedSrc = !isDarkMode && src.includes("simpleicons.org") 
    ? src.replace("/white", "") 
    : src;

  return (
    <img
      src={themedSrc}
      alt={alt}
      className="w-5 h-5 md:w-6 md:h-6 object-contain"
      loading="lazy"
    />
  );
};

const TechCard = ({ icon, name, isDarkMode }) => (
  <div className={`mx-2 sm:mx-3 md:mx-4 flex items-center gap-2 md:gap-3 px-4 py-2.5 md:px-6 md:py-3 rounded-xl md:rounded-2xl backdrop-blur-xl border transition-all duration-300 hover:scale-105 ${
    isDarkMode 
      ? "bg-white/5 border-orange-500/20 text-white hover:bg-white/10 hover:border-orange-400/50" 
      : "bg-black/5 border-blue-500/20 text-slate-900 hover:bg-black/10 hover:border-blue-400/50"
  }`}>
    <div className={`flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl border text-lg md:text-xl ${
      isDarkMode 
        ? "bg-orange-500/10 border-orange-400/20" 
        : "bg-blue-500/10 border-blue-400/20"
    }`}>
      {icon}
    </div>
    <span className="text-xs sm:text-sm md:text-base tracking-wide font-medium">{name}</span>
  </div>
);

// --- 3. Data ---

const techStackRow1 = [
  { name: "React", iconSrc: "https://cdn.simpleicons.org/react" },
  { name: "Node.js", iconSrc: "https://cdn.simpleicons.org/node.js" },
  { name: "MongoDB", iconSrc: "https://cdn.simpleicons.org/mongodb" },
  { name: "Express.js", iconSrc: "https://cdn.simpleicons.org/express/white" },
  { name: "Tailwind", iconSrc: "https://cdn.simpleicons.org/tailwindcss" },
  { name: "REST API", iconSrc: "https://cdn.simpleicons.org/postman" },
  { name: "MySQL", iconSrc: "https://cdn.simpleicons.org/mysql" },
];

const techStackRow2 = [
  { name: "JavaScript", iconSrc: "https://cdn.simpleicons.org/javascript" },
  { name: "C++", iconSrc: "https://cdn.simpleicons.org/cplusplus" },
  { name: "Java", iconSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
  { name: "Python", iconSrc: "https://cdn.simpleicons.org/python" },
  { name: "HTML", iconSrc: "https://cdn.simpleicons.org/html5" },
  { name: "CSS", iconSrc: "https://cdn.simpleicons.org/css" },
  { name: "Linux", iconSrc: "https://cdn.simpleicons.org/linux" },
  { name: "GitHub", iconSrc: "https://cdn.simpleicons.org/github/white" },
];

const softSkillsRow = [
  { name: "Problem Solving", iconSrc: "https://cdn.simpleicons.org/leetcode" },
  { name: "DSA", iconSrc: "https://cdn.simpleicons.org/cplusplus" },
  { name: "OS", iconSrc: "https://cdn.simpleicons.org/linux" },
  { name: "Security", iconSrc: "https://cdn.simpleicons.org/cloudflare" },
  { name: "DBMS", iconSrc: "https://cdn.simpleicons.org/mysql" },
  { name: "Teamwork", emoji: "🤝" },
];

// --- 4. Scrolling Row Component ---

const Row = ({ items, isDarkMode, duration = 40, reverse = false }) => {
  const duplicated = [...items, ...items, ...items, ...items];

  return (
    <div className="relative overflow-hidden flex w-full">
      <motion.div
        className="flex whitespace-nowrap will-change-transform"
        animate={{ x: reverse ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{
          duration,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {duplicated.map((tech, i) => (
          <TechCard 
            key={i} 
            name={tech.name}
            isDarkMode={isDarkMode}
            icon={tech.emoji || <Logo src={tech.iconSrc} alt={tech.name} isDarkMode={isDarkMode} />} 
          />
        ))}
      </motion.div>
    </div>
  );
};

// --- 5. Main Component ---

const TechStackSection = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <section className={`relative py-20 md:py-28 overflow-hidden transition-colors duration-500 ${
      isDarkMode ? "bg-black text-white" : "bg-white text-slate-900"
    }`} id="skills">

      <ParticleBackground isDarkMode={isDarkMode} />

      {/* Soft gradient background */}
      <div className={`absolute inset-0 -z-10 transition-colors duration-700 ${
        isDarkMode 
          ? "bg-[radial-gradient(circle_at_20%_30%,rgba(255,140,0,0.15),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(255,90,0,0.12),transparent_40%)]" 
          : "bg-[radial-gradient(circle_at_20%_30%,rgba(37,99,235,0.1),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(37,99,235,0.08),transparent_40%)]"
      }`} />

      <div className="max-w-screen-2xl mx-auto px-4 md:px-6 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className={`text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r bg-clip-text text-transparent ${
            isDarkMode ? "from-orange-400 to-orange-600" : "from-blue-600 to-cyan-500"
          }`}>
            Skills & Technologies
          </h2>
          <p className={`mt-4 text-sm md:text-base max-w-2xl mx-auto px-4 ${
            isDarkMode ? "text-white/60" : "text-slate-600"
          }`}>
            The programming languages, frameworks, and foundational concepts I utilize to design, build, and scale robust applications.
          </p>
        </motion.div>

        <div 
          className="space-y-6 md:space-y-10"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)"
          }}
        >
          <Row items={techStackRow1} isDarkMode={isDarkMode} duration={40} />
          <Row items={techStackRow2} isDarkMode={isDarkMode} duration={45} reverse />
          <Row items={softSkillsRow} isDarkMode={isDarkMode} duration={50} />
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;