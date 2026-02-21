/* eslint-disable no-unused-vars */
import React, { useState, useMemo, useContext} from 'react';
import{ ThemeContext } from '../App.jsx';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send, Sun, Moon } from 'lucide-react';
import { toast } from 'sonner';

// --- 🌟 THEMED FALLING STAR BACKGROUND ---
const FallingStars = ({ isDarkMode }) => {
  if(!isDarkMode) return null;
  const particles = useMemo(() => 
    Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 8,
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
          transition={{ duration: p.duration, repeat: Infinity, ease: "linear", delay: p.delay }}
        />
      ))}
    </div>
  );
};

const ContactSection = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success('Message sent!');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section 
      id="contact" 
      className={`relative py-16 md:py-32 px-4 sm:px-6 overflow-hidden min-h-screen flex items-center transition-colors duration-500 ${
        isDarkMode ? "bg-black text-white" : "bg-white text-slate-900"
      }`}
    >
      

      <FallingStars isDarkMode={isDarkMode} />
      
      <div className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
        isDarkMode 
          ? "bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.1),transparent_70%)]" 
          : "bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.05),transparent_70%)]"
      }`} />

      <div className="max-w-5xl mx-auto relative z-10 w-full">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent inline-block ${
            isDarkMode ? "bg-gradient-to-r from-orange-400 to-orange-600" : "bg-gradient-to-r from-blue-600 to-blue-800"
          }`}>
            Get In Touch
          </h2>
          <div className={`h-1 w-10 md:w-12 mx-auto mt-4 shadow-lg ${
            isDarkMode ? "bg-orange-600 shadow-orange-600/50" : "bg-blue-600 shadow-blue-600/30"
          }`} />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          
          {/* 📝 FORM SIDE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {[
                { name: 'name', type: 'text', placeholder: 'Your Name' },
                { name: 'email', type: 'email', placeholder: 'Your Email' }
              ].map((input) => (
                <div key={input.name} className="group">
                  <input
                    type={input.type}
                    name={input.name}
                    placeholder={input.placeholder}
                    value={formData[input.name]}
                    onChange={handleChange}
                    required
                    className={`w-full px-5 py-4 backdrop-blur-md border rounded-2xl outline-none transition-all text-base ${
                      isDarkMode 
                        ? "bg-white/5 border-white/10 focus:border-orange-500/50 focus:ring-4 focus:ring-orange-500/5 placeholder:text-gray-500" 
                        : "bg-slate-50 border-slate-200 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 placeholder:text-slate-400"
                    }`}
                  />
                </div>
              ))}

              <div className="group">
                <textarea
                  name="message"
                  placeholder="What's on your mind?"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className={`w-full px-5 py-4 backdrop-blur-md border rounded-2xl outline-none transition-all text-base resize-none ${
                    isDarkMode 
                      ? "bg-white/5 border-white/10 focus:border-orange-500/50 focus:ring-4 focus:ring-orange-500/5 placeholder:text-gray-500" 
                      : "bg-slate-50 border-slate-200 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 placeholder:text-slate-400"
                  }`}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all shadow-xl active:scale-[0.98] disabled:opacity-50 ${
                  isDarkMode 
                    ? "bg-gradient-to-r from-orange-500 to-orange-600 text-black shadow-orange-500/20" 
                    : "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-blue-600/20"
                }`}
              >
                {isSubmitting ? 'Sending...' : (
                  <>
                    Send Message <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* 🔗 INFO SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center items-center md:items-start text-center md:text-left order-1 md:order-2"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Let's <span className={isDarkMode ? "text-orange-500" : "text-blue-600"}>Collaborate</span>
            </h3>
            <p className={`mb-8 max-w-sm ${isDarkMode ? "text-gray-400" : "text-slate-500"}`}>
              I’m always interested in hearing about new projects or just chatting about tech. 
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mb-10">
              {[ 
                { icon: <Github />, href: "https://github.com/Pushkar1817" },
                { icon: <Linkedin />, href: "#" }
              ].map((link, i) => (
                <a 
                  key={i} 
                  href={link.href} 
                  target="_blank" 
                  rel="noreferrer"
                  className={`p-4 border rounded-2xl transition-all shadow-lg ${
                    isDarkMode 
                      ? "bg-white/5 border-white/10 hover:border-orange-500/50 hover:text-orange-500" 
                      : "bg-slate-50 border-slate-200 hover:border-blue-500/50 hover:text-blue-600"
                  }`}
                >
                  {React.cloneElement(link.icon, { size: 24 })}
                </a>
              ))}
            </div>

            {/* Contact Detail Card */}
            <div className={`w-full p-6 border rounded-3xl backdrop-blur-sm transition-colors duration-500 ${
              isDarkMode 
                ? "bg-orange-500/5 border-orange-500/10" 
                : "bg-blue-50 border-blue-100"
            }`}>
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl transition-colors duration-500 ${
                  isDarkMode ? "bg-orange-500 text-black" : "bg-blue-600 text-white"
                }`}>
                  <Mail size={20} />
                </div>
                <div className="text-left">
                  <p className={`text-[10px] uppercase tracking-widest font-bold ${
                    isDarkMode ? "text-orange-500" : "text-blue-600"
                  }`}>Email</p>
                  <p className="text-sm sm:text-base font-medium break-all">pushkaryewale1817@gmail.com</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;