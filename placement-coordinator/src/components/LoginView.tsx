import React, { useState } from "react";
import { StudentProfile } from "../types";
import { initialStudentProfile } from "../mockData";
import { 
  GraduationCap, 
  Sparkles, 
  User, 
  FileText, 
  ChevronRight, 
  Info,
  ShieldAlert
} from "lucide-react";

interface LoginViewProps {
  onLogin: (profile: StudentProfile) => void;
}

export default function LoginView({ onLogin }: LoginViewProps) {
  const [activeMode, setActiveMode] = useState<"default" | "custom">("default");

  // Custom login state
  const [customName, setCustomName] = useState("");
  const [customRegNo, setCustomRegNo] = useState("");
  const [customDept, setCustomDept] = useState("Computer Science and Engineering");
  const [customCgpa, setCustomCgpa] = useState("8.50");
  const [customArrears, setCustomArrears] = useState("0");
  const [customGradYear, setCustomGradYear] = useState("2026");

  const [error, setError] = useState<string | null>(null);

  const handleDefaultLogin = () => {
    // Clear any previous session and login with default Arun Kumar S
    onLogin(initialStudentProfile);
  };

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!customName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!customRegNo.trim()) {
      setError("Please enter your register number.");
      return;
    }

    const cgpaVal = Number(customCgpa);
    if (isNaN(cgpaVal) || cgpaVal < 0 || cgpaVal > 10) {
      setError("CGPA must be a valid number between 0.0 and 10.0");
      return;
    }

    const arrearsVal = Number(customArrears);
    if (isNaN(arrearsVal) || arrearsVal < 0) {
      setError("Standing Arrears must be 0 or more.");
      return;
    }

    // Merge custom credentials with initial profile details to avoid blank resume/skills
    const customProfile: StudentProfile = {
      ...initialStudentProfile,
      name: customName.trim(),
      registerNumber: customRegNo.trim(),
      department: customDept,
      cgpa: cgpaVal,
      standingArrears: arrearsVal,
      graduationYear: Number(customGradYear),
      // Update resume text so it compiles with the new name and grades
      resumeText: initialStudentProfile.resumeText
        ? initialStudentProfile.resumeText
            .replace(/Arun Kumar S/g, customName.trim())
            .replace(/311522104012/g, customRegNo.trim())
            .replace(/Computer Science and Engineering/g, customDept)
            .replace(/8\.25/g, cgpaVal.toFixed(2))
        : undefined
    };

    onLogin(customProfile);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      {/* Mesh Gradient Background Overlays */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-emerald-600/15 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Login Card Container */}
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 z-10 relative">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-500/20 mb-2">
            <GraduationCap className="w-8 h-8" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">Placement Hub Login</h1>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            Access your custom placement drives, AI resume advisor, and preparation sandbox.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 bg-white/5 border border-white/10 p-1.5 rounded-2xl gap-1">
          <button
            onClick={() => {
              setActiveMode("default");
              setError(null);
            }}
            className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeMode === "default"
                ? "bg-white/10 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Default Demo Account
          </button>
          <button
            onClick={() => {
              setActiveMode("custom");
              setError(null);
            }}
            className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeMode === "custom"
                ? "bg-white/10 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Custom Student Details
          </button>
        </div>

        {error && (
          <div className="bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs p-3.5 rounded-xl flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {/* MODE 1: Default Account Login */}
        {activeMode === "default" ? (
          <div className="space-y-5">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4.5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-300">
                <Info className="w-4 h-4" />
                <span>Pre-loaded Student Credentials</span>
              </div>
              <div className="text-[11px] text-slate-300 space-y-1">
                <p>• **Student Name**: Arun Kumar S</p>
                <p>• **Register No**: 311522104012</p>
                <p>• **Department**: Computer Science and Engineering</p>
                <p>• **Academic Score**: 8.25 CGPA | 0 standing arrears</p>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed italic pt-1 border-t border-white/5">
                Ideal for testing Google eligibility checks, resume scoring metrics, and immediate AI coordinator chats.
              </p>
            </div>

            <button
              onClick={handleDefaultLogin}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Instant Login with Default Account</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          /* MODE 2: Custom Student Login Form */
          <form onSubmit={handleCustomLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="e.g. Pavithra S"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full text-xs pl-10 pr-4 py-3 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Register Number</label>
                <input
                  type="text"
                  placeholder="e.g. 311522104105"
                  value={customRegNo}
                  onChange={(e) => setCustomRegNo(e.target.value)}
                  className="w-full text-xs p-3 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Graduation Year</label>
                <select
                  value={customGradYear}
                  onChange={(e) => setCustomGradYear(e.target.value)}
                  className="w-full text-xs p-3 border border-white/15 bg-slate-900 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option className="bg-slate-900 text-white" value="2026">2026</option>
                  <option className="bg-slate-900 text-white" value="2025">2025</option>
                  <option className="bg-slate-900 text-white" value="2027">2027</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Department Stream</label>
              <select
                value={customDept}
                onChange={(e) => setCustomDept(e.target.value)}
                className="w-full text-xs p-3 border border-white/15 bg-slate-900 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option className="bg-slate-900 text-white" value="Computer Science and Engineering">Computer Science and Engineering</option>
                <option className="bg-slate-900 text-white" value="Information Technology">Information Technology</option>
                <option className="bg-slate-900 text-white" value="Electronics and Communication Engineering">Electronics and Communication Engineering</option>
                <option className="bg-slate-900 text-white" value="Electrical and Electronics Engineering">Electrical and Electronics Engineering</option>
                <option className="bg-slate-900 text-white" value="Mechanical Engineering">Mechanical Engineering</option>
                <option className="bg-slate-900 text-white" value="Civil Engineering">Civil Engineering</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Current CGPA</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  placeholder="8.50"
                  value={customCgpa}
                  onChange={(e) => setCustomCgpa(e.target.value)}
                  className="w-full text-xs p-3 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Standing Arrears</label>
                <input
                  type="number"
                  min="0"
                  max="20"
                  placeholder="0"
                  value={customArrears}
                  onChange={(e) => setCustomArrears(e.target.value)}
                  className="w-full text-xs p-3 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-2"
            >
              <span>Create Session & Login</span>
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            </button>
          </form>
        )}
      </div>

      {/* Humble Footer */}
      <p className="mt-8 text-[10px] text-slate-500 font-bold uppercase tracking-widest z-10">
        Campus Placement AI Agent System
      </p>
    </div>
  );
}
