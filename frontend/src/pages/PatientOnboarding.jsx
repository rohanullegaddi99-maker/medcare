import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Activity, MapPin, Globe, ArrowRight, ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PatientOnboarding() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Prefer not to say',
    bloodGroup: '',
    address: '',
    language: 'English'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('patientProfile', JSON.stringify(formData));
    navigate('/dashboard');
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
          <h2 className="text-3xl font-black mb-1 tracking-tight">Patient Setup</h2>
          <p className="text-white/70 font-medium">Let's personalize your experience</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-bold text-white/80 flex items-center gap-2"><User className="w-4 h-4"/> Full Name</label>
            <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-black/40 rounded-xl border border-white/20 focus:border-white/60 text-white placeholder-white/40 outline-none transition-all" placeholder="John Doe" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-white/80">Age</label>
              <input type="number" name="age" required value={formData.age} onChange={handleChange} className="w-full px-4 py-3 bg-black/40 rounded-xl border border-white/20 focus:border-white/60 text-white placeholder-white/40 outline-none transition-all" placeholder="65" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-white/80">Gender</label>
              <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-3 bg-black/40 rounded-xl border border-white/20 focus:border-white/60 text-white outline-none transition-all [&>option]:text-black">
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
                <option>Prefer not to say</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-white/80 flex items-center gap-2"><Activity className="w-4 h-4"/> Blood Group</label>
              <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className="w-full px-4 py-3 bg-black/40 rounded-xl border border-white/20 focus:border-white/60 text-white outline-none transition-all [&>option]:text-black">
                <option value="">Select...</option>
                <option>A+</option><option>A-</option>
                <option>B+</option><option>B-</option>
                <option>AB+</option><option>AB-</option>
                <option>O+</option><option>O-</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-white/80 flex items-center gap-2"><Globe className="w-4 h-4"/> Language</label>
              <select name="language" value={formData.language} onChange={handleChange} className="w-full px-4 py-3 bg-black/40 rounded-xl border border-white/20 focus:border-white/60 text-white outline-none transition-all [&>option]:text-black">
                <option>English</option>
                <option>Hindi</option>
                <option>Kannada</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-white/80 flex items-center gap-2"><MapPin className="w-4 h-4"/> Address</label>
            <textarea name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-3 bg-black/40 rounded-xl border border-white/20 focus:border-white/60 text-white placeholder-white/40 outline-none transition-all resize-none" rows="2" placeholder="Your residential address"></textarea>
          </div>

          <button type="submit" className="w-full mt-6 bg-white hover:bg-white/90 text-black font-black py-4 rounded-xl text-lg transition-all flex items-center justify-center gap-2 group">
            Complete Setup
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
