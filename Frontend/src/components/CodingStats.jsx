/* eslint-disable no-unused-vars */
import React, { useEffect, useState, useMemo, useContext } from "react";
import { ThemeContext } from "../App";
import { motion } from "framer-motion";
import { BarChart3, Sun, Moon } from "lucide-react";

// ================= FETCH HELPERS =================
async function fetchLeetCode(username) {
  try {
    const res1 = await fetch(`https://alfa-leetcode-api.onrender.com/${username}/contest`);
    const res2 = await fetch(`https://alfa-leetcode-api.onrender.com/${username}/solved`);

    if (!res1.ok && !res2.ok) throw new Error("LeetCode contest API failed");

    const data1 = await res1.json();
    const data2 = await res2.json();

    return {
      rating: Math.round(data1.contestRating ?? 0),
      highestRating: Math.round(Math.max(...(data1.contestParticipation?.map((c) => c.rating) || [0]))),
      easySolved: data2.easySolved ?? 0,
      mediumSolved: data2.mediumSolved ?? 0,
      hardSolved: data2.hardSolved ?? 0,
      totalSolved: data2.solvedProblem ?? 0,
    };
  } catch {
    return { rating: 0, highestRating: 0, easySolved: 0, mediumSolved: 0, hardSolved: 0, totalSolved: 0 };
  }
}

// ================= 🌟 THEMED FALLING STAR BACKGROUND =================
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
            opacity: isDarkMode ? 0.3 : 0.15,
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

// ================= COMMON CARD WRAPPER =================
const CardWrapper = ({ children, isDarkMode }) => (
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className={`relative backdrop-blur-xl border rounded-3xl sm:rounded-[2rem] p-6 sm:p-8 h-full transition-all duration-500 ${
      isDarkMode 
        ? "bg-white/5 border-white/10 shadow-[0_0_40px_rgba(255,140,0,0.15)]" 
        : "bg-black/5 border-slate-200 shadow-[0_0_40px_rgba(37,99,235,0.08)]"
    }`}
  >
    <div className={`absolute inset-0 rounded-3xl sm:rounded-[2rem] pointer-events-none ${
      isDarkMode 
        ? "bg-gradient-to-br from-orange-500/10 via-transparent to-purple-500/10" 
        : "bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5"
    }`} />
    <div className="relative z-10 h-full flex flex-col">{children}</div>
  </motion.div>
);

// ================= STATS CARD =================
const StatsCard = ({ username, isDarkMode }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchLeetCode(username);
      setStats({ ...data, lastUpdated: new Date().toLocaleTimeString() });
      setLoading(false);
    };
    load();
  }, [username]);

  if (loading)
    return <div className={`h-[380px] sm:h-[420px] rounded-3xl sm:rounded-[2rem] animate-pulse border ${
      isDarkMode ? "bg-white/5 border-white/10" : "bg-black/5 border-slate-200"
    }`} />;

  return (
    <CardWrapper isDarkMode={isDarkMode}>
      <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
        <a
          href="https://leetcode.com/pushkaryewale1817/"
          target="_blank"
          rel="noopener noreferrer"
          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform shrink-0 
          bg-orange-500`}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png"
            alt="LeetCode"
            className="w-6 h-6 sm:w-7 sm:h-7 " // Inverting for better visibility on color
          />
        </a>
        <div className="leading-tight truncate">
          <h3 className={`text-2xl sm:text-3xl font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>LeetCode</h3>
          <p className={`text-xs sm:text-sm truncate ${isDarkMode ? "text-white/60" : "text-slate-500"}`}>@{username}</p>
        </div>
      </div>

      <div className="flex items-end justify-between mb-6 sm:mb-8">
        <div>
          <div className={`flex items-center gap-2 mb-1 ${isDarkMode ? "text-orange-300" : "text-blue-600"}`}>
            <BarChart3 size={16} className="sm:w-[18px] sm:h-[18px]" />
            <span className="text-xs sm:text-sm">Rating</span>
          </div>
          <div className="flex items-baseline gap-2 sm:gap-3">
            <span className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDarkMode ? "text-white" : "text-slate-900"}`}>{stats.rating}</span>
            <span className={`text-yellow-400 font-semibold text-base sm:text-lg`}>Knight</span>
          </div>
        </div>
        <div className="text-right">
          <p className={`text-[10px] sm:text-xs ${isDarkMode ? "text-white/50" : "text-slate-400"}`}>Highest</p>
          <p className={`text-lg sm:text-xl font-bold ${isDarkMode ? "text-white" : "text-slate-800"}`}>{stats.highestRating ?? stats.rating}</p>
        </div>
      </div>

      <div className={`rounded-2xl py-3 sm:py-4 text-center mb-6 sm:mb-8 border ${
        isDarkMode ? "bg-white/5 border-white/10" : "bg-blue-50/50 border-blue-100"
      }`}>
        <p className={`text-xs sm:text-sm ${isDarkMode ? "text-white/60" : "text-slate-500"}`}>Total Solved</p>
        <p className={`text-2xl sm:text-3xl font-bold tracking-tight ${isDarkMode ? "text-white" : "text-blue-600"}`}>{stats.totalSolved}</p>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center mt-auto">
        {[
          { v: stats.easySolved, c: isDarkMode ? "text-emerald-400" : "text-emerald-600", t: "Easy" },
          { v: stats.mediumSolved, c: isDarkMode ? "text-amber-400" : "text-amber-600", t: "Medium" },
          { v: stats.hardSolved, c: isDarkMode ? "text-red-400" : "text-red-600", t: "Hard" },
        ].map((s) => (
          <div key={s.t} className={`rounded-xl py-2 sm:py-3 border ${
            isDarkMode ? "bg-white/5 border-white/10" : "bg-white border-slate-100 shadow-sm"
          }`}>
            <div className={`text-lg sm:text-xl font-bold ${s.c}`}>{s.v}</div>
            <div className={`text-[10px] sm:text-xs ${isDarkMode ? "text-white/50" : "text-slate-400"}`}>{s.t}</div>
          </div>
        ))}
      </div>
      <p className={`text-[10px] sm:text-xs mt-5 sm:mt-6 text-right ${isDarkMode ? "text-white/40" : "text-slate-400"}`}>Updated: {stats.lastUpdated}</p>
    </CardWrapper>
  );
};

// ================= COMBINED CARD =================
const VerticalCombinedCard = ({ codechefStats, codingNinjasStats, isDarkMode }) => (
  <CardWrapper isDarkMode={isDarkMode}>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-6 md:gap-10 h-full place-items-center">
      {[
        {
          title: "CodeChef",
          username: "pushkar_yewale",
          stats: codechefStats,
          color: isDarkMode ? "bg-orange-500" : "bg-orange-600",
          link: "https://www.codechef.com/users/pushkar_yewale",
          logo: "https://cdn.codechef.com/images/cc-logo.svg",
          badge: "3★",
        },
        {
          title: "Coding Ninjas",
          username: "pushkaryewale",
          stats: codingNinjasStats,
          color: "bg-white",
          link: "https://www.naukri.com/code360/profile/pushkaryewale",
          badge: "Candidate Master",
          logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB8AAAAgCAMAAADdXFNzAAAA5FBMVEX////518L1u4/zpGfznVH1o1L1qVb2rFL2q0n0pz74uGnzuJXseADrfQDtiCDsiRLtkhvtkwDslwDunBTzmQD528vseiLsgyPthSLtih/tjR7tjx3tlBrtlxjumRbumhX5zbfqbQDrgCb85tzrfijseSvseyr//PjscBDujQDwhkjvqWfwsGT2u3L+8Or0yKf1q4jtdCX1lGbseC3whk3veDrvk1GoqqjNzc3l5ubvl15eYF8wMjM/QUROUlV8foC8vb34+PeNio4pLTEgHyIdIijukD/1xZr1yZvyhkP6lgDwnlrX/twrAAABaklEQVR4AY2TAxYDUQxFU9u2bdtu97+fJtOM6nswuN95H/5Go9Xp9QaDwUiYTCazxWKxStZmdzicThfhdnsQr9fn8/nZBoKOUDjsdEai0ZjbHU8kEslUSvbpTDaLPvzB5zJ59CHuH3PH44lkkjT7QjFPDVQTsC/R6OViMU/9eX2VCi1PwEO+WkCP/R0Ova4mUBdpoG5maHzULXgDDS/0t+fgPe0O+aAWPtDt9NB/7A79Tq+A48MnBj30wSG+jcYTpZiMx7Kf4ttsvliuRusNwGY82i7nu63aT/aL+fwwA/TL/W6xOEwknw/S63i5mK1BYD2b70by+or2JhAbkNjwe1fwQRt8PZ+8vQQfz/dR4MB7n8uQp/odtdqTwFkCkEunKPiw0/EoPwWA8PqvUj7QU/4inC8OGOcryP59/iif5KX4yV7KdzAb4vE5nnI+iUDZ/vDRt57vl7h8D+cX1688J63udlPn12KCX9wBWbRKsaJkX5QAAAAASUVORK5CYII=",
        },
      ].map((s, i) => (
        <React.Fragment key={s.title}>
          {i > 0 && <div className={`w-full h-px sm:hidden ${isDarkMode ? "bg-white/10" : "bg-slate-200"}`} />}
          
          <div className="flex flex-col items-center text-center space-y-2 sm:space-y-3 w-full">
            <a
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-12 h-12 sm:w-14 sm:h-14 ${s.color} rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition border ${
                !isDarkMode && s.title === "Coding Ninjas" ? "border-slate-200" : "border-transparent"
              }`}
            >
              <img src={s.logo} alt={s.title} className={`w-6 h-6 sm:w-8 sm:h-8 ${s.title === "CodeChef" ? "" : ""}`} />
            </a>
            <h3 className={`text-xl sm:text-2xl font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>{s.title}</h3>
            <p className={`text-xs sm:text-sm ${isDarkMode ? "text-white/60" : "text-slate-500"}`}>@{s.username}</p>
            {s.badge && <div className={`text-yellow-400 text-sm sm:text-base font-semibold`}>{s.badge}</div>}
            
            <div className="pt-2">
              <p className={`text-[10px] sm:text-xs uppercase tracking-wider mb-1 ${isDarkMode ? "text-white/60" : "text-slate-400"}`}>Current Rating</p>
              <p className={`text-2xl sm:text-3xl font-black ${isDarkMode ? "text-white" : "text-slate-900"}`}>{s.stats?.rating ?? 0}</p>
            </div>
            
            <div>
              <p className={`text-[10px] sm:text-xs uppercase tracking-wider mb-1 ${isDarkMode ? "text-white/60" : "text-slate-400"}`}>Highest Rating</p>
              <p className={`text-lg sm:text-xl font-bold ${isDarkMode ? "text-white" : "text-slate-800"}`}>{s.stats?.highestRating ?? s.stats?.rating ?? 0}</p>
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  </CardWrapper>
);

// ================= MAIN =================
export default function CompetitiveStats() {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  
  const codechefStats = { rating: 1609, highestRating: 1610 };
  const codingNinjasStats = { rating: 1890, highestRating: 2005 };

  return (
    <section className={`relative min-h-screen px-4 sm:px-6 py-16 md:py-24 overflow-hidden transition-colors duration-500 ${
      isDarkMode ? "bg-black text-white" : "bg-white text-slate-900"
    }`} id="stats">
      
      

      <FallingStars isDarkMode={isDarkMode} />

      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ duration: 2 }} 
        className={`absolute inset-0 z-10 pointer-events-none transition-colors duration-700 ${
          isDarkMode 
            ? "bg-[radial-gradient(circle_at_top,rgba(255,140,0,0.18),transparent_60%)]" 
            : "bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.08),transparent_60%)]"
        }`} 
      />

      <motion.div 
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }} 
        transition={{ duration: 12, repeat: Infinity }} 
        className={`absolute top-20 left-4 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 blur-3xl rounded-full z-0 pointer-events-none opacity-50 ${
          isDarkMode ? "bg-orange-500/20" : "bg-blue-400/20"
        }`} 
      />

      <div className="relative z-20 max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className={`text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent mb-10 sm:mb-16 text-center px-2 ${
            isDarkMode ? "bg-gradient-to-r from-orange-400 to-orange-600" : "bg-gradient-to-r from-blue-600 to-blue-800"
          }`}
        >
          Competitive Programming Stats
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          <StatsCard username="pushkaryewale1817" isDarkMode={isDarkMode} />
          <VerticalCombinedCard 
            codechefStats={codechefStats} 
            codingNinjasStats={codingNinjasStats} 
            isDarkMode={isDarkMode} 
          />
        </div>
      </div>
    </section>
  );
}