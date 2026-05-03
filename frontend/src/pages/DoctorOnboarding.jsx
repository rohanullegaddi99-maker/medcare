import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Stethoscope, Building, ArrowRight, ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DoctorOnboarding() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    specialization: '',
    clinic: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('doctorProfile', JSON.stringify(formData));
    navigate('/dashboard'); // Route to MedEase AI dashboard instead of old caregiver dashboard
  };

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center justify-center relative z-10 py-10">
      <div className="w-full flex justify-start mb-6">
        <button onClick={() => navigate(-1)} className="glass-dark px-4 py-2 rounded-full hover:bg-white/10 transition-colors flex items-center gap-2 text-white font-bold">
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>
      </div>
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card w-full overflow-hidden">
        <div className="bg-white/10 p-6 text-white text-center border-b border-white/20">
          <h2 className="text-3xl font-black mb-1 tracking-tight">Doctor Registration</h2>
          <p className="text-white/70 font-medium">Join the MedEase AI network</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-bold text-white/80 flex items-center gap-2"><User className="w-4 h-4"/> Full Name</label>
            <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-black/40 rounded-xl border border-white/20 focus:border-white/60 text-white placeholder-white/40 outline-none transition-all" placeholder="Dr. Sarah Smith" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-white/80 flex items-center gap-2"><Mail className="w-4 h-4"/> Email Address</label>
            <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-black/40 rounded-xl border border-white/20 focus:border-white/60 text-white placeholder-white/40 outline-none transition-all" placeholder="doctor@clinic.com" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-white/80 flex items-center gap-2"><Stethoscope className="w-4 h-4"/> Specialization</label>
            <input type="text" name="specialization" required value={formData.specialization} onChange={handleChange} className="w-full px-4 py-3 bg-black/40 rounded-xl border border-white/20 focus:border-white/60 text-white placeholder-white/40 outline-none transition-all" placeholder="e.g. Cardiology, General Practice" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-white/80 flex items-center gap-2"><Building className="w-4 h-4"/> Clinic/Hospital Name</label>
            <input type="text" name="clinic" required value={formData.clinic} onChange={handleChange} className="w-full px-4 py-3 bg-black/40 rounded-xl border border-white/20 focus:border-white/60 text-white placeholder-white/40 outline-none transition-all" placeholder="City General Hospital" />
          </div>

          <button type="submit" className="w-full mt-6 bg-white hover:bg-white/90 text-black font-black py-4 rounded-xl text-lg transition-all flex items-center justify-center gap-2 group">
            Register Account
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
