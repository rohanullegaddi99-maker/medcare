import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import PatientOnboarding from './pages/PatientOnboarding';
import DoctorOnboarding from './pages/DoctorOnboarding';
import Dashboard from './pages/Dashboard';
import CaregiverDashboard from './pages/CaregiverDashboard';
import { Stethoscope, User, HelpCircle, Activity, Globe, Info, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-dark mt-auto border-t border-white/10 p-8 z-10 relative"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="text-2xl font-bold tracking-widest text-white/90 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">LUMINA</div>
          <p className="text-sm text-white/60 text-center md:text-left max-w-xs">Simplifying healthcare for everyone through compassionate AI design.</p>
        </div>
        
        <div className="grid grid-cols-3 gap-12 text-sm text-white/70">
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white">Discover</h4>
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/patient-onboarding" className="hover:text-white transition-colors">Patients</Link>
            <Link to="/doctor-onboarding" className="hover:text-white transition-colors">Doctors</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white">Mission</h4>
            <a href="#" className="hover:text-white transition-colors">About Us</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white">Concierge</h4>
            <a href="#" className="hover:text-white transition-colors">Support</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
            <a href="#" className="hover:text-white transition-colors">Emergency</a>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-white/10 flex justify-between items-center text-white/40 text-xs">
        <p>© 2026 MedEase AI. All rights reserved.</p>
        <div className="flex gap-4">
          <Globe size={16} className="hover:text-white transition-colors cursor-pointer" />
          <Info size={16} className="hover:text-white transition-colors cursor-pointer" />
          <Heart size={16} className="hover:text-white transition-colors cursor-pointer" />
        </div>
      </div>
    </motion.footer>
  );
}

function App() {
  const [elderMode, setElderMode] = useState(false);

  useEffect(() => {
    if (elderMode) {
      document.documentElement.classList.add('elder-mode');
    } else {
      document.documentElement.classList.remove('elder-mode');
    }
  }, [elderMode]);

  return (
    <Router>
      <div className={`min-h-screen font-sans flex flex-col relative overflow-hidden ${elderMode ? 'text-lg' : 'text-base'}`}>
        {/* Immersive Video Background */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="fixed inset-0 w-full h-full object-cover z-0"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_114316_1c7889ad-2885-410e-b493-98119fee0ddb.mp4" type="video/mp4" />
        </video>
        
        {/* Dark Overlay for Readability */}
        <div className="fixed inset-0 bg-black/60 z-0 backdrop-blur-[2px]"></div>

        {/* Global Navigation / Header */}
        <header className="glass relative z-20 sticky top-0 px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <Activity className="text-white" size={32} />
            <h1 className="text-2xl font-bold tracking-wide">MedEase <span className="font-light opacity-80">AI</span></h1>
          </Link>
          <div className="flex gap-4 items-center">
            <button 
              onClick={() => setElderMode(!elderMode)}
              className={`px-4 py-2 rounded-full border transition-all duration-300 flex items-center gap-2 ${elderMode ? 'bg-white text-black border-white' : 'border-white/30 text-white hover:bg-white/10'}`}
            >
              <User size={18} />
              {elderMode ? 'Normal Mode' : 'Elder Mode'}
            </button>
            <Link to="/patient-onboarding" className="px-4 py-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-all text-white backdrop-blur-md">Patient Login</Link>
            <Link to="/doctor-onboarding" className="px-4 py-2 rounded-full bg-white text-black hover:bg-white/90 transition-all shadow-[0_0_15px_rgba(255,255,255,0.5)]">Doctor Login</Link>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 relative z-10 w-full max-w-7xl mx-auto p-4 md:p-8 flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/patient-onboarding" element={<PatientOnboarding />} />
            <Route path="/doctor-onboarding" element={<DoctorOnboarding />} />
            <Route path="/dashboard" element={<Dashboard elderMode={elderMode} />} />
            <Route path="/caregiver-dashboard" element={<CaregiverDashboard />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
