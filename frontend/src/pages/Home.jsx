import React from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, Stethoscope, ArrowRight, Activity, Brain, Languages, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full text-center">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl w-full flex flex-col items-center z-10"
      >
        <motion.div variants={itemVariants} className="glass inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border-white/30 text-white/90">
          <Activity size={18} className="text-blue-300" />
          <span className="text-sm font-medium tracking-wide">Next-Gen AI Healthcare</span>
        </motion.div>

        <motion.h2 variants={itemVariants} className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight tracking-tight drop-shadow-2xl">
          Healthcare <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-300 via-white to-blue-200">Simplified.</span>
        </motion.h2>

        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl font-light">
          MedEase AI transforms complex medical prescriptions into clear, actionable instructions for everyone. Designed with care for elderly and non-technical users.
        </motion.p>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 w-full justify-center">
          <Link to="/patient-onboarding" className="group relative overflow-hidden glass-card flex items-center justify-center gap-3 hover:bg-white/20 text-white px-10 py-5 text-xl font-bold transition-all hover:scale-105 duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <UserPlus className="w-6 h-6 relative z-10" />
            <span className="relative z-10">Patient Access</span>
            <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all relative z-10" />
          </Link>
          <Link to="/doctor-onboarding" className="group relative overflow-hidden glass-card flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white px-10 py-5 text-xl font-bold transition-all hover:scale-105 duration-300 border-white/10">
            <Stethoscope className="w-6 h-6 relative z-10 text-blue-200" />
            <span className="relative z-10">Doctor Portal</span>
            <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all text-blue-200 relative z-10" />
          </Link>
        </motion.div>
        
        {/* Features Preview */}
        <motion.div variants={containerVariants} className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          <motion.div variants={itemVariants} className="glass-card p-8 group hover:bg-white/20 transition-all duration-300">
            <Link to="/patient-onboarding" className="block w-full h-full">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400/20 to-purple-400/20 flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 transition-transform">
                <Brain className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">AI Simplification</h3>
              <p className="text-white/70 text-base leading-relaxed font-light">Advanced LLMs break down complex medical jargon into easy-to-read instructions.</p>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-card p-8 group hover:bg-white/20 transition-all duration-300">
            <Link to="/patient-onboarding" className="block w-full h-full">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400/20 to-teal-400/20 flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 transition-transform">
                <Languages className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">Multilingual Voice</h3>
              <p className="text-white/70 text-base leading-relaxed font-light">Available in English, Hindi, and Kannada with native voice playback capabilities.</p>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-card p-8 group hover:bg-white/20 transition-all duration-300">
            <Link to="/patient-onboarding" className="block w-full h-full">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400/20 to-red-400/20 flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 transition-transform">
                <Heart className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-300 transition-colors">Elder-Friendly</h3>
              <p className="text-white/70 text-base leading-relaxed font-light">Dedicated 'Elder Mode' featuring high-contrast UI, larger fonts, and simplified navigation.</p>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
