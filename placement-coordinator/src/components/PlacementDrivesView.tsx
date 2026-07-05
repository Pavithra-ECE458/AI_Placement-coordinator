import React, { useState } from "react";
import { PlacementDrive, StudentProfile } from "../types";
import { 
  Building2, 
  MapPin, 
  Clock, 
  DollarSign, 
  CheckCircle, 
  XCircle, 
  Sparkles, 
  Plus, 
  Send,
  Loader2,
  Calendar,
  Layers,
  Award
} from "lucide-react";

interface PlacementDrivesViewProps {
  drives: PlacementDrive[];
  studentProfile: StudentProfile;
  onAddDrive: (drive: PlacementDrive) => void;
}

export default function PlacementDrivesView({ drives, studentProfile, onAddDrive }: PlacementDrivesViewProps) {
  const [selectedDrive, setSelectedDrive] = useState<PlacementDrive | null>(null);
  
  // Recruiter form state
  const [showAddDrive, setShowAddDrive] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [salaryPackage, setSalaryPackage] = useState("");
  const [type, setType] = useState<any>("Full-Time");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [venue, setVenue] = useState("");
  const [mode, setMode] = useState<any>("Online");
  const [deadline, setDeadline] = useState("");
  const [minCgpa, setMinCgpa] = useState(7.0);
  const [arrears, setArrears] = useState(0);
  const [allowedDepts, setAllowedDepts] = useState<string[]>(["Computer Science and Engineering", "Information Technology"]);
  const [requiredSkills, setRequiredSkills] = useState("");
  const [certificationRequired, setCertificationRequired] = useState(false);

  // AI eligibility explainer state
  const [aiReport, setAiReport] = useState<any | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [errorAi, setErrorAi] = useState<string | null>(null);

  // Quick Client-Side eligibility logic
  const checkClientEligibility = (drive: PlacementDrive) => {
    const reasons: string[] = [];
    const crit = drive.eligibilityCriteria;
    
    if (studentProfile.cgpa < crit.minCgpa) {
      reasons.push(`CGPA is ${studentProfile.cgpa.toFixed(2)} (Required: ${crit.minCgpa})`);
    }
    
    if (studentProfile.standingArrears > crit.maxStandingArrears) {
      reasons.push(`Arrears are ${studentProfile.standingArrears} (Max allowed: ${crit.maxStandingArrears})`);
    }
    
    const isDeptAllowed = crit.allowedDepartments.includes(studentProfile.department);
    if (!isDeptAllowed) {
      reasons.push(`Department ${studentProfile.department} is not listed in recruitment list`);
    }
    
    if (crit.graduationYear !== studentProfile.graduationYear) {
      reasons.push(`Graduation year is ${studentProfile.graduationYear} (Required: ${crit.graduationYear})`);
    }

    if (crit.certificationRequired) {
      const hasCloudCert = studentProfile.certifications.some(c => 
        c.toLowerCase().includes("cloud") || c.toLowerCase().includes("aws") || c.toLowerCase().includes("azure")
      );
      if (!hasCloudCert) {
        reasons.push("Requires relevant cloud or technical certification which is currently missing on profile");
      }
    }

    return {
      eligible: reasons.length === 0,
      reasons
    };
  };

  const handleCreateDrive = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !jobRole.trim() || !salaryPackage.trim()) return;

    onAddDrive({
      id: `drive-${Date.now()}`,
      companyName,
      jobRole,
      salaryPackage,
      type,
      date: date || "TBD",
      time: time || "TBD",
      venue: venue || "Main Campus",
      mode,
      registrationDeadline: deadline || "TBD",
      eligibilityCriteria: {
        minCgpa: Number(minCgpa),
        allowedDepartments: allowedDepts,
        maxStandingArrears: Number(arrears),
        requiredSkills: requiredSkills.split(",").map(s => s.trim()).filter(s => s.length > 0),
        graduationYear: 2026,
        internshipRequired: false,
        certificationRequired
      }
    });

    setCompanyName("");
    setJobRole("");
    setSalaryPackage("");
    setVenue("");
    setDate("");
    setTime("");
    setDeadline("");
    setShowAddDrive(false);
  };

  const handleAskCoordinator = async (drive: PlacementDrive) => {
    setLoadingAi(true);
    setErrorAi(null);
    setAiReport(null);

    try {
      const response = await fetch("/api/gemini/explain-eligibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: studentProfile, drive }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to contact Gemini");
      }

      const data = await response.json();
      setAiReport(data);
    } catch (err: any) {
      console.error(err);
      setErrorAi(err.message || "An error occurred while generating the AI analysis.");
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSelectDrive = (drive: PlacementDrive) => {
    setSelectedDrive(drive);
    setAiReport(null);
    setErrorAi(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* List of active drives */}
      <div className="lg:col-span-1 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-base font-extrabold text-white">Placement Drives</h2>
            <p className="text-xs text-slate-400">Select a drive to evaluate status</p>
          </div>
          <button
            onClick={() => setShowAddDrive(!showAddDrive)}
            className="text-xs bg-white/10 border border-white/10 text-blue-300 px-3 py-1.5 rounded-xl font-bold hover:bg-white/15 transition-all cursor-pointer"
          >
            {showAddDrive ? "View Drives" : "Recruiter: Add Job"}
          </button>
        </div>

        {/* Mock Recruiter: Add Drive Form */}
        {showAddDrive ? (
          <form onSubmit={handleCreateDrive} className="bg-white/5 border border-white/10 rounded-2xl p-4.5 shadow-lg space-y-3.5 backdrop-blur-md">
            <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider">Publish Campus Drive</h3>
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Company Name</label>
              <input 
                type="text" 
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Oracle" 
                className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Job Role</label>
                <input 
                  type="text" 
                  value={jobRole}
                  onChange={(e) => setJobRole(e.target.value)}
                  placeholder="e.g. Associate Developer" 
                  className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">CTC Package</label>
                <input 
                  type="text" 
                  value={salaryPackage}
                  onChange={(e) => setSalaryPackage(e.target.value)}
                  placeholder="e.g. 10.5 LPA" 
                  className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Type</label>
                <select 
                  value={type} 
                  onChange={(e) => setType(e.target.value)}
                  className="w-full text-xs p-2.5 border border-white/15 bg-slate-900 text-white rounded-xl"
                >
                  <option className="bg-slate-900" value="Full-Time">Full-Time</option>
                  <option className="bg-slate-900" value="Internship">Internship</option>
                  <option className="bg-slate-900" value="Intern + FTE">Intern + FTE</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Mode</label>
                <select 
                  value={mode} 
                  onChange={(e) => setMode(e.target.value)}
                  className="w-full text-xs p-2.5 border border-white/15 bg-slate-900 text-white rounded-xl"
                >
                  <option className="bg-slate-900" value="Online">Online Assessment</option>
                  <option className="bg-slate-900" value="Offline">On-Campus Offline</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Min CGPA</label>
                <input 
                  type="number" 
                  step="0.1"
                  min="0"
                  max="10"
                  value={minCgpa}
                  onChange={(e) => setMinCgpa(Number(e.target.value))}
                  className="w-full text-xs p-2.5 border border-white/15 bg-slate-900 text-white rounded-xl"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Max Arrears</label>
                <input 
                  type="number" 
                  min="0"
                  max="10"
                  value={arrears}
                  onChange={(e) => setArrears(Number(e.target.value))}
                  className="w-full text-xs p-2.5 border border-white/15 bg-slate-900 text-white rounded-xl"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-1">
              <input 
                type="checkbox" 
                id="certCheck"
                checked={certificationRequired}
                onChange={(e) => setCertificationRequired(e.target.checked)}
                className="rounded border-white/10 bg-slate-900/40 text-blue-500 focus:ring-blue-500"
              />
              <label htmlFor="certCheck" className="text-xs font-bold text-slate-300">Requires Tech Certification</label>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Venue / Link</label>
              <input 
                type="text" 
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="Placement Seminar Hall" 
                className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Assessment Date</label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full text-xs p-2.5 border border-white/15 bg-slate-900 text-white rounded-xl"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Reg Deadline</label>
                <input 
                  type="date" 
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full text-xs p-2.5 border border-white/15 bg-slate-900 text-white rounded-xl"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full text-xs bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white p-3 rounded-xl font-bold shadow-md transition-all cursor-pointer"
            >
              Post Drive
            </button>
          </form>
        ) : (
          <div className="space-y-3.5">
            {drives.map(drive => {
              const { eligible } = checkClientEligibility(drive);
              const isSelected = selectedDrive?.id === drive.id;

              return (
                <div
                  key={drive.id}
                  onClick={() => handleSelectDrive(drive)}
                  className={`border rounded-2xl p-4.5 cursor-pointer transition-all ${
                    isSelected 
                      ? "border-blue-500 bg-white/10 shadow-lg ring-1 ring-blue-500/30" 
                      : "border-white/10 hover:border-white/20 bg-white/5"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-extrabold text-xs text-white uppercase tracking-wide">{drive.companyName}</h4>
                      <p className="text-xs text-slate-300 mt-1">{drive.jobRole}</p>
                    </div>
                    <span className="text-[9px] font-mono bg-white/10 border border-white/10 text-slate-200 px-2 py-0.5 rounded font-extrabold uppercase tracking-wide">
                      {drive.type}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3 mt-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="font-mono text-white font-extrabold">{drive.salaryPackage}</span>
                    </span>
                    <span className="text-white/10">|</span>
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{drive.mode}</span>
                    </span>
                  </div>

                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5 text-[10px]">
                    <span className="text-slate-400 font-medium">Deadline: {drive.registrationDeadline}</span>
                    <span className={`font-bold flex items-center gap-1 ${eligible ? "text-emerald-400" : "text-amber-400"}`}>
                      {eligible ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          Eligible
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5 text-amber-400" />
                          Ineligible
                        </>
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Drive Details & AI Explainer */}
      <div className="lg:col-span-2">
        {selectedDrive ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md text-white shadow-lg space-y-6">
            {/* Header info */}
            <div className="border-b border-white/10 pb-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                    <Building2 className="w-6 h-6 text-slate-300" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white">{selectedDrive.companyName}</h3>
                    <p className="text-xs text-slate-400 font-semibold">{selectedDrive.jobRole} ({selectedDrive.type})</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-emerald-400 font-mono bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-xl">
                    CTC: {selectedDrive.salaryPackage}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <div>
                    <span className="block text-[9px] uppercase text-slate-400 font-bold">Drive Date & Time</span>
                    <span className="font-semibold text-white">{selectedDrive.date} @ {selectedDrive.time}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <div>
                    <span className="block text-[9px] uppercase text-slate-400 font-bold">Venue Mode</span>
                    <span className="font-semibold text-white">{selectedDrive.venue} ({selectedDrive.mode})</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <div>
                    <span className="block text-[9px] uppercase text-slate-400 font-bold">Registration Closing</span>
                    <span className="font-bold text-amber-400">{selectedDrive.registrationDeadline}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Eligibility Parameter Comparison Matrix */}
            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Campus Eligibility Criteria Matching</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* CGPA Check */}
                <div className="flex items-center justify-between p-3.5 border border-white/10 rounded-xl bg-white/5">
                  <div className="text-xs">
                    <span className="font-bold block text-slate-200">Minimum Cumulative GPA</span>
                    <span className="text-slate-400 text-[11px]">Requires {selectedDrive.eligibilityCriteria.minCgpa.toFixed(2)} | Current: {studentProfile.cgpa.toFixed(2)}</span>
                  </div>
                  {studentProfile.cgpa >= selectedDrive.eligibilityCriteria.minCgpa ? (
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  )}
                </div>

                {/* Arrears Check */}
                <div className="flex items-center justify-between p-3.5 border border-white/10 rounded-xl bg-white/5">
                  <div className="text-xs">
                    <span className="font-bold block text-slate-200">Maximum Outstanding Arrears</span>
                    <span className="text-slate-400 text-[11px]">Allows max {selectedDrive.eligibilityCriteria.maxStandingArrears} | Current: {studentProfile.standingArrears}</span>
                  </div>
                  {studentProfile.standingArrears <= selectedDrive.eligibilityCriteria.maxStandingArrears ? (
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  )}
                </div>

                {/* Department allowed */}
                <div className="flex items-center justify-between p-3.5 border border-white/10 rounded-xl bg-white/5">
                  <div className="text-xs">
                    <span className="font-bold block text-slate-200">Department Streams Eligible</span>
                    <span className="text-slate-400 text-[11px] block max-w-[220px] truncate">
                      {selectedDrive.eligibilityCriteria.allowedDepartments.join(", ")}
                    </span>
                  </div>
                  {selectedDrive.eligibilityCriteria.allowedDepartments.includes(studentProfile.department) ? (
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  )}
                </div>

                {/* Certifications required */}
                <div className="flex items-center justify-between p-3.5 border border-white/10 rounded-xl bg-white/5">
                  <div className="text-xs">
                    <span className="font-bold block text-slate-200">Mandatory Certifications</span>
                    <span className="text-slate-400 text-[11px]">
                      {selectedDrive.eligibilityCriteria.certificationRequired ? "Cloud Certificate Required" : "No formal credentials required"}
                    </span>
                  </div>
                  {!selectedDrive.eligibilityCriteria.certificationRequired || 
                   studentProfile.certifications.some(c => c.toLowerCase().includes("cloud") || c.toLowerCase().includes("aws") || c.toLowerCase().includes("azure")) ? (
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  )}
                </div>
              </div>
            </div>

            {/* AI Advisor trigger */}
            <div className="bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="text-xs font-bold text-white flex items-center justify-center sm:justify-start gap-1.5">
                  <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
                  Need a full profile & readiness breakdown?
                </h4>
                <p className="text-[11px] text-slate-300">Get a detailed evaluation, career recommendations, and actionable next steps.</p>
              </div>
              <button
                onClick={() => handleAskCoordinator(selectedDrive)}
                disabled={loadingAi}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs px-4.5 py-2.5 rounded-xl font-bold flex items-center gap-1.5 transition-all shadow-md shrink-0 disabled:opacity-50 cursor-pointer"
              >
                {loadingAi ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Analyzing Profile...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Explain with Coordinator AI
                  </>
                )}
              </button>
            </div>

            {/* AI Report Section */}
            {errorAi && (
              <div className="bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs p-4 rounded-xl leading-relaxed">
                {errorAi}
              </div>
            )}

            {aiReport && (
              <div className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden shadow-lg backdrop-blur-sm">
                <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-4 flex items-center justify-between border-b border-white/10">
                  <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    AI Coordinator Counselor Report
                  </span>
                  <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full uppercase border ${
                    aiReport.eligibilityStatus.toLowerCase().includes("not") 
                      ? "bg-amber-500/20 text-amber-300 border-amber-500/30" 
                      : "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                  }`}>
                    {aiReport.eligibilityStatus}
                  </span>
                </div>

                <div className="p-5 space-y-4.5 text-xs text-slate-200 leading-relaxed">
                  {/* Summary */}
                  <div className="space-y-1 bg-white/5 p-4 border border-white/10 rounded-xl">
                    <h5 className="font-bold uppercase tracking-wider text-[10px] text-blue-400">Summary</h5>
                    <p>{aiReport.summary}</p>
                  </div>

                  {/* Reasons */}
                  <div className="space-y-1 bg-white/5 p-4 border border-white/10 rounded-xl">
                    <h5 className="font-bold uppercase tracking-wider text-[10px] text-blue-400">Eligibility Analysis</h5>
                    <ul className="list-disc pl-4 space-y-1 text-slate-300">
                      {aiReport.reasons.map((reason: string, idx: number) => (
                        <li key={idx}>{reason}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Recommendations */}
                  <div className="space-y-1 bg-white/5 p-4 border border-white/10 rounded-xl">
                    <h5 className="font-bold uppercase tracking-wider text-[10px] text-blue-400">Recommendations</h5>
                    <ul className="list-disc pl-4 space-y-1 text-slate-300">
                      {aiReport.recommendations.map((rec: string, idx: number) => (
                        <li key={idx}>{rec}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Items */}
                  <div className="space-y-1 bg-white/5 p-4 border border-white/10 rounded-xl">
                    <h5 className="font-bold uppercase tracking-wider text-[10px] text-blue-400">Action Items</h5>
                    <ul className="list-disc pl-4 space-y-1 text-slate-300">
                      {aiReport.actionItems.map((act: string, idx: number) => (
                        <li key={idx} className="font-semibold text-white">{act}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Next Steps */}
                  <div className="space-y-1 bg-white/5 p-4 border border-white/10 rounded-xl">
                    <h5 className="font-bold uppercase tracking-wider text-[10px] text-blue-400">Next Steps</h5>
                    <ul className="list-disc pl-4 space-y-1 text-slate-300">
                      {aiReport.nextSteps.map((step: string, idx: number) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center shadow-lg text-slate-400 backdrop-blur-md">
            <Building2 className="w-12 h-12 mx-auto mb-3 text-slate-600" />
            <p className="text-xs font-semibold uppercase tracking-wide">Please select a Placement Drive from the list to evaluate eligibility or explain with AI.</p>
          </div>
        )}
      </div>
    </div>
  );
}
