/* eslint-disable no-unused-vars */
import React, { useState, useMemo, useEffect, useContext } from "react";
import { ThemeContext } from "../App.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Sun, Moon } from "lucide-react";

const projectsData = [
  {
    url: "1",
    title: "PICT-SubmiTech",
    description: "Sample project description.",
    fullDescription:
      "A full-stack academic submission management platform built to streamline assignments, tracking, and evaluation workflows for institutes.",
    date: "2025",
    languages: ["React", "Node", "MongoDB", "Express", "Tailwind"],
    image: "./src/images/PICT-SubmiTech.png",
    github: "https://github.com/anupsinh16/SubmiTech",
    live: "https://submi-tech.vercel.app/",
  },
  {
    url: "2",
    title: "Monk Mode - Productivity App",
    description: "Another cool project.",
    fullDescription:
      "A distraction-free productivity system designed to help users focus deeply using session tracking, goals, and analytics.",
    date: "2024",
    languages: ["React", "Node", "MongoDB", "Express", "Tailwind"],
    image: "./src/images/Monk-Mode-Web.png",
    github: "https://github.com/Pushkar1817/monk-mode-web",
    live: "https://monk-mode-web.vercel.app/home",
  },
  {
    url: "3",
    title: "Hotel Tapovan - Frontend Website",
    description: "Creative portfolio build.",
    fullDescription:
      "A modern responsive hotel website focused on elegant UI, smooth animations, and booking-friendly UX.",
    date: "2024",
    languages: ["React", "Tailwind"],
    image: "https://ceblog.s3.amazonaws.com/wp-content/uploads/2021/03/10114044/image2-8.png",
    github: "#",
    live: "#",
  },
  {
    url: "4",
    title: "Portfolio Website",
    description: "Full stack production app.",
    fullDescription:
      "A personal developer portfolio showcasing projects, skills, and achievements with immersive glass UI and animations.",
    date: "2023",
    languages: ["React", "Tailwind"],
    image: "https://ceblog.s3.amazonaws.com/wp-content/uploads/2021/03/10114044/image2-8.png",
    github: "#",
    live: "#",
  },
];

// --- 🌟 THEMED FALLING STAR COMPONENT ---
const FallingStars = ({ isDarkMode }) => {
  if(!isDarkMode) return null;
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

const ProjectCard = ({ project, index, onSelect, isDarkMode }) => {
  return (
    <motion.div
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`group cursor-pointer relative flex flex-col h-full rounded-2xl md:rounded-3xl overflow-hidden border transition-all duration-500 hover:-translate-y-2 md:hover:-translate-y-3 backdrop-blur-xl ${
        isDarkMode 
          ? "border-white/10 bg-white/5 hover:border-orange-400/60 hover:shadow-[0_25px_70px_rgba(255,140,0,0.3)]" 
          : "border-slate-200 bg-black/5 hover:border-blue-400/60 hover:shadow-[0_25px_70px_rgba(37,99,235,0.15)]"
      }`}
    >
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 sm:h-56 md:h-64 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-600 backdrop-blur-sm ${
          isDarkMode ? "bg-gradient-to-tr from-orange-500/15 to-orange-400/15" : "bg-gradient-to-tr from-blue-500/10 to-blue-400/10"
        }`} />
      </div>

      <div className="relative flex flex-col flex-grow p-5 md:p-7">
        <h3 className={`text-lg md:text-xl font-bold mb-2 md:mb-3 transition-colors duration-300 tracking-tight ${
          isDarkMode ? "text-white group-hover:text-orange-300" : "text-slate-900 group-hover:text-blue-600"
        }`}>
          {project.title}
        </h3>

        <p className={`text-xs md:text-sm leading-relaxed mb-4 md:mb-5 line-clamp-2 ${
          isDarkMode ? "text-white/75" : "text-slate-600"
        }`}>
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4 md:mb-5 mt-auto">
          {project.languages.map((lang, i) => (
            <span
              key={i}
              className={`text-[10px] md:text-xs px-2.5 py-1 md:px-3 md:py-1.5 rounded-full border ${
                isDarkMode 
                  ? "bg-orange-500/12 text-orange-300 border-orange-500/25" 
                  : "bg-blue-500/10 text-blue-600 border-blue-500/20"
              }`}
            >
              {lang}
            </span>
          ))}
        </div>

        <div className={`flex items-center justify-between text-[10px] md:text-xs pt-3 border-t mt-auto ${
          isDarkMode ? "text-white/50 border-white/10" : "text-slate-400 border-slate-200"
        }`}>
          <span className="font-mono tracking-wider">{project.date}</span>
          <span className={`font-medium transition-all duration-400 ${
            isDarkMode ? "text-orange-400" : "text-blue-600"
          }`}>
            View →
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectDetailModal = ({ project, onClose, isDarkMode }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-md px-4 py-6 sm:px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className={`relative max-w-4xl w-full max-h-[90vh] flex flex-col rounded-2xl md:rounded-3xl border backdrop-blur-2xl overflow-hidden shadow-2xl ${
          isDarkMode ? "bg-[#0f0f0f]/95 border-white/10" : "bg-white border-slate-200"
        }`}
      >
        <div className="overflow-y-auto custom-scrollbar">
          <img src={project.image} alt={project.title} className="w-full h-48 sm:h-64 md:h-72 object-cover" />

          <div className="p-6 md:p-8">
            <h2 className={`text-2xl md:text-3xl font-bold mb-3 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              {project.title}
            </h2>
            <p className={`text-sm md:text-base mb-6 leading-relaxed ${isDarkMode ? "text-white/70" : "text-slate-600"}`}>
              {project.fullDescription}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.languages.map((lang, i) => (
                <span key={i} className={`text-xs px-3 py-1.5 rounded-full border ${
                  isDarkMode ? "bg-orange-500/15 text-orange-300 border-orange-500/30" : "bg-blue-500/10 text-blue-600 border-blue-500/30"
                }`}>
                  {lang}
                </span>
              ))}
            </div>

            <div className={`flex flex-col-reverse sm:flex-row items-start sm:items-center justify-between gap-4 pt-5 border-t ${
              isDarkMode ? "border-white/10" : "border-slate-200"
            }`}>
              <button onClick={onClose} className={`text-sm font-medium transition-colors ${
                isDarkMode ? "text-orange-400 hover:text-orange-300" : "text-blue-600 hover:text-blue-700"
              }`}>
                ← Back to projects
              </button>

              <div className="flex gap-3 w-full sm:w-auto justify-end">
                {[
                  { icon: <Github />, link: project.github },
                  { icon: <ExternalLink />, link: project.live }
                ].map((btn, i) => (
                  <a key={i} href={btn.link} target="_blank" rel="noreferrer" className={`p-2.5 rounded-full border transition-all ${
                    isDarkMode 
                      ? "bg-white/5 border-white/10 text-white/80 hover:bg-orange-500/20 hover:border-orange-400/40" 
                      : "bg-black/5 border-slate-200 text-slate-600 hover:bg-blue-500/10 hover:border-blue-400/40 hover:text-blue-600"
                  }`}>
                    {React.cloneElement(btn.icon, { size: 20 })}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectList = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const [expanded, setExpanded] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = expanded ? projectsData : projectsData.slice(0, 3);

  return (
    <section className={`relative py-16 md:py-24 lg:py-28 px-4 sm:px-6 overflow-hidden transition-colors duration-500 ${
      isDarkMode ? "bg-black text-white" : "bg-white text-slate-900"
    }`} id="projects">

      <FallingStars isDarkMode={isDarkMode} />

      <div className={`absolute inset-0 transition-colors duration-700 ${
        isDarkMode 
          ? "bg-[radial-gradient(circle_at_top,rgba(255,140,0,0.12),transparent_60%)]" 
          : "bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.08),transparent_60%)]"
      }`} />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent mb-4 md:mb-6 ${
            isDarkMode ? "bg-gradient-to-r from-orange-400 to-orange-600" : "bg-gradient-to-r from-blue-600 to-blue-800"
          }`}>
            Projects
          </h2>
          <p className={`max-w-2xl mx-auto text-base md:text-lg leading-relaxed px-2 ${isDarkMode ? "text-white/70" : "text-slate-600"}`}>
            I love turning ideas into real projects — combining technology, design, and creativity to build meaningful digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-10 md:mt-20">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              index={index}
              onSelect={setSelectedProject}
              isDarkMode={isDarkMode}
            />
          ))}
        </div>

        {!expanded && (
          <div className={`mt-16 md:mt-24 flex justify-center pt-12 md:pt-20 bg-gradient-to-t to-transparent ${
            isDarkMode ? "from-black/90" : "from-white/90"
          }`}>
            <motion.button
              onClick={() => setExpanded(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className={`px-6 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl border-2 transition-all duration-400 font-semibold text-base md:text-lg tracking-wide ${
                isDarkMode 
                  ? "border-orange-500/30 bg-white/5 text-orange-400 hover:bg-orange-500/10 hover:shadow-[0_15px_40px_rgba(255,140,0,0.25)]" 
                  : "border-blue-500/30 bg-black/5 text-blue-600 hover:bg-blue-500/10 hover:shadow-[0_15px_40px_rgba(37,99,235,0.1)]"
              }`}
            >
              View More Projects
            </motion.button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            isDarkMode={isDarkMode}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectList;