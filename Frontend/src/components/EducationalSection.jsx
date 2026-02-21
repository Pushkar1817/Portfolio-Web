/* eslint-disable no-unused-vars */
import React, { useMemo, useState, useContext } from "react";
import { ThemeContext } from "../App";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

const ParticleBackground = ({ isDarkMode }) => {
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

const EducationTimeline = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  const educationData = [
    {
      id: 1,
      years: "2022–2026",
      degree: "B.E., Computer Engineering",
      institution: "PICT, Pune",
      grade: "GPA: 9.36/10",
      desc: "Specializing in Data Structures and Full-Stack Development.",
    },
    {
      id: 2,
      years: "2021–2022",
      degree: "Higher Secondary Education",
      institution: "Disha Public School & Jr. College, Wai",
      grade: "Percentage: 90%",
      desc: "Focused on PCM with an emphasis on analytical problem solving.",
    },
    {
      id: 3,
      years: "2019–2020",
      degree: "Secondary Education",
      institution: "Disha Public School & Jr. College, Wai",
      grade: "Percentage: 90%",
      desc: "Laying the foundation in Science and Mathematics.",
    },
  ];

  return (
    <section 
      className={`py-20 md:py-32 px-4 sm:px-6 relative overflow-hidden transition-colors duration-500 ${
        isDarkMode ? "bg-[#050505] text-white" : "bg-white text-slate-900"
      }`} 
      id="education"
    >
      
      <ParticleBackground isDarkMode={isDarkMode} />

      {/* Glow Effects */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none transition-opacity duration-700 ${
        isDarkMode 
          ? "bg-[radial-gradient(circle_at_50%_-20%,rgba(249,115,22,0.15),transparent_70%)]" 
          : "bg-[radial-gradient(circle_at_50%_-20%,rgba(37,99,235,0.1),transparent_70%)]"
      }`} />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent inline-block ${
            isDarkMode ? "bg-gradient-to-r from-orange-400 to-orange-600" : "bg-gradient-to-r from-blue-600 to-blue-800"
          }`}>
            Education
          </h2>
          <div className={`h-1 w-10 md:w-12 mx-auto mt-4 transition-all duration-500 ${
            isDarkMode ? "bg-orange-600 shadow-[0_0_20px_rgba(234,88,12,0.8)]" : "bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.4)]"
          }`} />
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className={`absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px ${
            isDarkMode 
              ? "bg-gradient-to-b from-transparent via-orange-500/40 to-transparent" 
              : "bg-gradient-to-b from-transparent via-blue-400/40 to-transparent"
          }`} />

          <div className="space-y-12 md:space-y-24">
            {educationData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center justify-between w-full ${
                  index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
                }`}
              >
                <div className="hidden md:block w-[45%]" />

                {/* Timeline Dot */}
                <div className="absolute left-5 md:left-1/2 md:-translate-x-1/2 z-20 -translate-x-[6px] md:-translate-x-1/2">
                  <div className={`w-3 h-3 rounded-full transition-all duration-500 ${
                    isDarkMode 
                      ? "bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,1)] outline-orange-500/20" 
                      : "bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.6)] outline-blue-500/20"
                  } outline outline-4`} />
                </div>

                {/* Card Container */}
                <div className="w-full md:w-[45%] pl-12 md:pl-0">
                  <div className={`group relative p-[1px] rounded-2xl transition-all duration-500 border ${
                    isDarkMode 
                      ? "bg-gradient-to-br from-orange-500/20 to-transparent hover:from-orange-500/40 border-transparent" 
                      : "bg-white border-slate-200 shadow-sm hover:border-blue-400/50"
                  }`}>
                    <div className={`p-5 sm:p-6 md:p-8 rounded-2xl relative overflow-hidden transition-transform duration-500 group-hover:-translate-y-1 ${
                      isDarkMode ? "bg-[#0a0a0a]" : "bg-slate-50/50"
                    }`}>
                      
                      <div className="flex justify-between items-start mb-4">
                        <span className={`font-mono text-[10px] md:text-xs font-bold tracking-widest px-2 md:px-3 py-1 rounded-full border transition-colors ${
                          isDarkMode 
                            ? "text-orange-500 bg-orange-500/10 border-orange-500/20" 
                            : "text-blue-600 bg-blue-50 border-blue-100"
                        }`}>
                          {item.years}
                        </span>
                      </div>
                      
                      <h3 className={`text-xl md:text-2xl font-bold mb-1 transition-colors leading-tight ${
                        isDarkMode ? "text-white group-hover:text-orange-400" : "text-slate-900 group-hover:text-blue-600"
                      }`}>
                        {item.degree}
                      </h3>
                      
                      <p className={`font-medium text-xs md:text-sm mb-3 italic ${
                        isDarkMode ? "text-gray-400" : "text-slate-500"
                      }`}>
                        {item.institution}
                      </p>

                      <p className={`text-xs md:text-sm leading-relaxed mb-5 ${
                        isDarkMode ? "text-gray-500" : "text-slate-600"
                      }`}>
                        {item.desc}
                      </p>

                      <div className={`inline-block font-bold text-xs md:text-sm tracking-tight border-b pb-1 ${
                        isDarkMode ? "text-orange-400 border-orange-500/30" : "text-blue-700 border-blue-200"
                      }`}>
                        {item.grade}
                      </div>

                      {/* Bottom decorative blur */}
                      <div className={`absolute -bottom-10 -right-10 w-24 md:w-32 h-24 md:h-32 blur-3xl transition-all duration-700 group-hover:opacity-40 ${
                        isDarkMode ? "bg-orange-600/5 group-hover:bg-orange-600/15" : "bg-blue-400/5 group-hover:bg-blue-400/15"
                      }`} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationTimeline;