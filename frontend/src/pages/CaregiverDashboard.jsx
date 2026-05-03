import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Clock, AlertTriangle, ShieldCheck, Phone, ChevronLeft, FileText } from 'lucide-react';

export default function CaregiverDashboard() {
  const navigate = useNavigate();
  const [patientRoutine, setPatientRoutine] = useState([]);
  const [patientProfile, setPatientProfile] = useState(null);
  
  useEffect(() => {
    const savedRoutine = localStorage.getItem('patientRoutine');
    if (savedRoutine) setPatientRoutine(JSON.parse(savedRoutine));

    const savedProfile = localStorage.getItem('patientProfile');
    if (savedProfile) setPatientProfile(JSON.parse(savedProfile));
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      <header className="bg-slate-800 p-4 shadow-sm flex justify-between items-center text-white sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 bg-slate-700 rounded-full shadow-sm hover:bg-slate-600 transition-colors">
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <ShieldCheck className="w-6 h-6 text-emerald-400" />
          <h1 className="text-xl font-bold">Caregiver Hub</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Monitoring Mode</span>
        </div>
      </header>

      <main className="p-4 max-w-4xl mx-auto mt-4 space-y-6">
        
        {/* Patient Info Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-2xl">
              {patientProfile ? patientProfile.name.charAt(0) : 'P'}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">{patientProfile ? patientProfile.name : "Waiting for Patient"}</h2>
              <p className="text-slate-500 font-medium">
                {patientProfile ? `Age: ${patientProfile.age} • Blood: ${patientProfile.bloodGroup}` : "No patient connected yet"}
              </p>
            </div>
          </div>
          {patientProfile ? (
            <button className="p-3 bg-emerald-100 text-emerald-700 rounded-full hover:bg-emerald-200">
              <Phone className="w-6 h-6" />
            </button>
          ) : (
            <button 
              onClick={() => {
                alert("In a real app, you would scan the patient's QR code here.");
                // Mock connection by pulling from local storage anyway
                const saved = localStorage.getItem('patientProfile');
                if (saved) setPatientProfile(JSON.parse(saved));
              }}
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors"
            >
              Connect
            </button>
          )}
        </div>

        {/* Adherence Overview */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-slate-500 font-bold mb-1">Active Medicines</p>
            <p className="text-4xl font-black text-indigo-600">{patientRoutine.length}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-slate-500 font-bold mb-1">Missed Doses</p>
            <p className="text-4xl font-black text-emerald-500">0</p>
          </div>
        </div>

        {/* Patient's Raw Uploaded Prescription */}
        <div className="bg-indigo-50 rounded-2xl shadow-sm border border-indigo-100 overflow-hidden">
          <div className="bg-indigo-100 border-b border-indigo-200 p-4">
            <h3 className="font-bold text-indigo-800 text-lg flex items-center gap-2">
              <FileText className="w-5 h-5" /> Last Uploaded Prescription / Description
            </h3>
          </div>
          <div className="p-5">
            {localStorage.getItem('patientLastPrescription') ? (
              <p className="text-indigo-900 font-medium whitespace-pre-wrap">
                {localStorage.getItem('patientLastPrescription')}
              </p>
            ) : (
              <p className="text-indigo-400 italic">No prescription text uploaded by patient yet.</p>
            )}
          </div>
        </div>

        {/* Routine Overview */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 p-4">
            <h3 className="font-bold text-slate-700 text-lg flex items-center gap-2">
              <Clock className="w-5 h-5" /> Patient's Routine
            </h3>
          </div>
          
          <div className="p-4">
            {patientRoutine.length === 0 ? (
              <p className="text-slate-500 text-center py-8 font-medium">No medicines in routine.</p>
            ) : (
              <div className="space-y-4">
                {patientRoutine.map((med) => (
                  <div key={med.id} className="border border-slate-100 p-4 rounded-xl">
                    <h4 className="font-bold text-slate-800 text-xl mb-1">{med.medicine_name || "Unknown Medicine"}</h4>
                    <p className="text-indigo-600 font-bold mb-3">{med.dosage} • {med.frequency_per_day}</p>
                    
                    <div className="space-y-2">
                      {med.schedule?.map((s, i) => (
                        <div key={i} className="flex justify-between items-center bg-slate-50 p-2 rounded-lg">
                          <span className="font-bold text-slate-700">{s.time}</span>
                          <span className="text-slate-500 text-sm">{s.instruction}</span>
                        </div>
                      ))}
                    </div>

                    {med.warnings?.length > 0 && (
                      <div className="mt-4 flex items-start gap-2 bg-red-50 text-red-700 p-3 rounded-lg text-sm font-medium">
                        <AlertTriangle className="w-5 h-5 shrink-0" />
                        <span>{med.warnings.join(", ")}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </main>
    </div>
  );
}
