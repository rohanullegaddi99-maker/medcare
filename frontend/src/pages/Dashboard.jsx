import { useState, useEffect, useRef } from 'react';
import { Camera, FileText, Upload, Volume2, Clock, AlertCircle, Loader2, Sun, Moon, Sunrise, CheckCircle, Plus, Calendar, AlertTriangle, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  // --- 🧩 1. FRONTEND FIX: UI LANGUAGE ---
  const [contentLanguage, setContentLanguage] = useState("en"); // values: "en", "hi", "kn"
  const [activeTab, setActiveTab] = useState("input"); 
  const [textInput, setTextInput] = useState("");
  const [medicines, setMedicines] = useState([]);
  const [overallSummary, setOverallSummary] = useState("");
  const [extractedText, setExtractedText] = useState("");
  const [rawOCR, setRawOCR] = useState(""); // New state for debugging
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const [emergencyMode, setEmergencyMode] = useState(false);
  
  const fileInputRef = useRef(null);

  useEffect(() => {
    window.speechSynthesis.getVoices();
  }, []);

  // --- 🔊 4. VOICE SYSTEM (STABLE) ---
  const handleSpeak = async (customMedicines = medicines) => {
    const text = (customMedicines || [])
      .map(m => m.doctor_explanation || m.simple_instruction || `${m.name}. ${m.schedule?.map(s => s.instruction).join(". ")}`)
      .join(". ");

    if (!text || text.length < 5) return;

    // --- 🔊 LANGUAGE MAP ---
    const langMap = { en: "en-US", hi: "hi-IN", kn: "kn-IN" };
    const selectedLang = langMap[contentLanguage] || "en-US";

    const voices = await new Promise(res => {
      let v = window.speechSynthesis.getVoices();
      if (v.length) return res(v);
      window.speechSynthesis.onvoiceschanged = () => res(window.speechSynthesis.getVoices());
    });

    const voice =
      voices.find(v => v.lang === selectedLang) ||
      voices.find(v => v.lang.startsWith(selectedLang.split("-")[0])) ||
      voices[0];

    const u = new SpeechSynthesisUtterance(text);
    u.lang = selectedLang;
    u.voice = voice;
    u.rate = 0.9;

    // --- 🔊 CRITICAL FIX ---
    window.speechSynthesis.cancel();
    setTimeout(() => {
      window.speechSynthesis.speak(u);
    }, 200);
  };

  const handleLanguageChange = (lang) => {
    setContentLanguage(lang);
    // Note: Since AI is currently replaced by deterministic parser,
    // translation of content is handled by voice/display settings here if needed.
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setIsAnalyzing(true);
    setError(null);
    const formData = new FormData();
    formData.append('image', file);
    try {
      const response = await fetch('http://localhost:5000/api/analyze/image', { method: 'POST', body: formData });
      const data = await response.json();
      if (response.ok) {
        setMedicines(data.medicines || []);
        setOverallSummary(data.overall_summary || "");
        setExtractedText(data.extractedText || "Image");
        setRawOCR(data.extractedText || ""); 
        setActiveTab('results');
        handleSpeak(data.medicines);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Connection failed');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleTextAnalyze = async () => {
    if (!textInput.trim()) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/api/analyze/text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textInput })
      });
      const data = await response.json();
      if (response.ok) {
        setMedicines(data.medicines || []);
        setOverallSummary(data.overall_summary || "");
        setExtractedText(textInput);
        setActiveTab('results');
        handleSpeak(data.medicines);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Analysis failed');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getTimeIcon = (time) => {
    const lower = time.toLowerCase();
    if (lower.includes('morning')) return <Sunrise className="w-8 h-8 text-amber-500" />;
    if (lower.includes('night')) return <Moon className="w-8 h-8 text-indigo-400" />;
    return <Clock className="w-8 h-8 text-slate-400" />;
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 p-4 min-h-screen">
      {/* --- 🎨 3. UI ALWAYS ENGLISH --- */}
      <div className="glass-dark p-4 rounded-2xl flex justify-between items-center border border-white/10 shadow-xl">
        <h1 className="text-2xl font-black text-white tracking-tight">MedGuide AI</h1>
        <div className="flex gap-2">
          <button onClick={() => handleLanguageChange('en')} className={`px-4 py-2 rounded-xl font-bold transition-all ${contentLanguage === 'en' ? 'bg-white text-black shadow-lg scale-105' : 'text-white/50 hover:text-white'}`}>English</button>
          <button onClick={() => handleLanguageChange('hi')} className={`px-4 py-2 rounded-xl font-bold transition-all ${contentLanguage === 'hi' ? 'bg-white text-black shadow-lg scale-105' : 'text-white/50 hover:text-white'}`}>Hindi</button>
          <button onClick={() => handleLanguageChange('kn')} className={`px-4 py-2 rounded-xl font-bold transition-all ${contentLanguage === 'kn' ? 'bg-white text-black shadow-lg scale-105' : 'text-white/50 hover:text-white'}`}>Kannada</button>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/20 border border-red-500/50 text-white p-5 rounded-2xl flex items-center gap-4">
          <AlertCircle className="w-8 h-8 text-red-400" />
          <p className="font-bold text-lg">{error}</p>
        </div>
      )}

      {/* English Tabs */}
      <div className="glass-dark p-1 rounded-2xl flex shadow-lg">
        <button className={`flex-1 py-4 rounded-xl font-black text-lg transition-all ${activeTab === 'input' ? 'bg-white text-black shadow-md' : 'text-white/50'}`} onClick={() => setActiveTab('input')}>Scan</button>
        <button className={`flex-1 py-4 rounded-xl font-black text-lg transition-all ${activeTab === 'results' ? 'bg-white text-black shadow-md' : 'text-white/50'}`} onClick={() => { if(medicines.length > 0) setActiveTab('results'); }}>Result</button>
      </div>

      {isAnalyzing && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex flex-col items-center justify-center p-6 text-center">
          <Loader2 className="w-20 h-20 text-blue-500 animate-spin mb-6" />
          <h2 className="text-3xl font-black text-white tracking-widest uppercase">Processing...</h2>
        </div>
      )}

      <AnimatePresence mode="wait">
        {activeTab === 'input' && (
          <motion.div key="input" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="glass-card p-12 text-center flex flex-col items-center border border-white/5 shadow-2xl">
              <h2 className="text-4xl font-black text-white mb-3 tracking-tighter">Add Medicine</h2>
              <p className="text-white/60 text-lg mb-10 font-medium">Upload a picture of the label or type it in.</p>
              <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleImageUpload} />
              <button onClick={() => fileInputRef.current?.click()} className="w-full flex items-center justify-center gap-5 bg-white text-black p-8 rounded-[2rem] hover:scale-[1.02] active:scale-95 transition-all shadow-2xl">
                <Camera className="w-10 h-10" /> 
                <span className="text-3xl font-black uppercase">Take Photo</span>
              </button>
            </div>
            <div className="glass-card p-10">
              <h2 className="text-2xl font-black text-white mb-6">Type Manually</h2>
              <textarea value={textInput} onChange={(e) => setTextInput(e.target.value)} className="w-full h-40 p-6 bg-black/40 border border-white/10 rounded-2xl text-white text-xl outline-none mb-6" placeholder="Example: Tab Paracetamol 500mg..."></textarea>
              <button onClick={handleTextAnalyze} className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl text-2xl shadow-xl transition-all active:scale-95">Simplify</button>
            </div>
          </motion.div>
        )}

        {activeTab === 'results' && medicines.length > 0 && (
          <motion.div key="results" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
            
            <div className="flex flex-wrap gap-4 justify-between items-center">
              <div className="flex gap-4">
                <button 
                  onClick={() => handleSpeak()} 
                  className="flex items-center gap-3 px-8 py-5 bg-white text-black font-black rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all"
                >
                  <Volume2 className="w-8 h-8 text-blue-600" /> 
                  <span className="text-xl">Listen Instructions</span>
                </button>
              </div>
              <button onClick={() => setEmergencyMode(!emergencyMode)} className={`px-8 py-4 rounded-full font-black text-xl transition-all ${emergencyMode ? 'bg-red-600 shadow-[0_0_30px_rgba(220,38,38,0.7)] animate-pulse' : 'bg-red-500/10 text-red-300'}`}>
                {emergencyMode ? 'Emergency Mode ON' : 'Emergency Mode'}
              </button>
            </div>

            <div className="glass-card p-10 border-l-[12px] border-blue-500 bg-blue-500/10 shadow-xl">
              <p className="text-white text-2xl font-bold leading-relaxed">{overallSummary}</p>
            </div>

            {medicines.map((med, idx) => (
              <div key={idx} className={`glass-card p-10 relative overflow-hidden border border-white/5 shadow-2xl ${emergencyMode ? 'border-red-500 bg-red-900/30' : ''}`}>
                <div className="flex justify-between items-start mb-10">
                  <div className="flex-1">
                    <h2 className="text-5xl font-black text-white mb-4 leading-none tracking-tighter">{med.name}</h2>
                  </div>
                  <button onClick={() => handleSpeak([med])} className="bg-white p-5 rounded-3xl hover:bg-slate-100 transition-all shadow-xl active:scale-90">
                    <Volume2 className="w-10 h-10 text-black" />
                  </button>
                </div>

                <div className="space-y-6 mb-10">
                  <h3 className="text-white/40 font-black uppercase tracking-[0.3em] text-sm mb-6">Your Personal Guidance</h3>
                  <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 shadow-inner group-hover:border-blue-500/30 transition-all">
                    <p className="text-white text-3xl font-medium leading-relaxed">
                      {med.doctor_explanation || med.simple_instruction}
                    </p>
                  </div>
                </div>

                {med.warnings?.length > 0 && (
                  <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-[2rem]">
                    <h4 className="text-red-400 font-black mb-4 flex items-center gap-3 uppercase tracking-widest text-sm"><AlertTriangle className="w-6 h-6" /> Warnings</h4>
                    <div className="space-y-3">
                      {med.warnings.map((w, i) => <p key={i} className="text-white/90 text-lg font-bold flex items-start gap-3"><span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span> {w}</p>)}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* --- 🔍 RAW OCR DEBUG VIEW --- */}
            {rawOCR && (
              <div className="glass-card p-6 mt-12 bg-black/40 border-dashed border-white/10 opacity-60 hover:opacity-100 transition-opacity">
                <h4 className="text-white/40 font-black uppercase tracking-widest text-xs mb-4">Raw Machine Text (Debug)</h4>
                <div className="text-white/40 font-mono text-sm break-words whitespace-pre-wrap leading-tight">
                  {rawOCR}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
