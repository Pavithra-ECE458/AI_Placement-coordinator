import { useState } from "react";
import { PlacementDrive, StudentProfile } from "../types";
import { 
  Building, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Loader2, 
  Award, 
  HelpCircle, 
  Code, 
  MessageSquare, 
  BrainCircuit, 
  CheckSquare 
} from "lucide-react";

interface InterviewPrepViewProps {
  studentProfile: StudentProfile;
  drives: PlacementDrive[];
}

export default function InterviewPrepView({ studentProfile, drives }: InterviewPrepViewProps) {
  const [selectedCompany, setSelectedCompany] = useState(drives[0]?.companyName || "Google");
  const [customCompany, setCustomCompany] = useState("");
  const [jobRole, setJobRole] = useState(drives[0]?.jobRole || "Software Engineering Graduate");
  const [programmingLanguage, setProgrammingLanguage] = useState(studentProfile.programmingLanguages[0] || "C++");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Prep material state
  const [prepMaterial, setPrepMaterial] = useState<{
    hrQuestions: { question: string; sampleAnswer: string }[];
    techQuestions: { question: string; sampleAnswer: string }[];
    codingQuestions: { title: string; description: string; solutionConcept: string }[];
    aptitudeTopics: string[];
    behavioralQuestions: { question: string; starApproach: string }[];
    tips: string[];
  } | null>(null);

  // Expanded indices states
  const [expandedHr, setExpandedHr] = useState<number | null>(null);
  const [expandedTech, setExpandedTech] = useState<number | null>(null);
  const [expandedCoding, setExpandedCoding] = useState<number | null>(null);
  const [expandedBehavioral, setExpandedBehavioral] = useState<number | null>(null);

  const handleGeneratePrep = async () => {
    setLoading(true);
    setError(null);
    setPrepMaterial(null);

    const targetCompany = selectedCompany === "Other" ? customCompany : selectedCompany;
    if (selectedCompany === "Other" && !customCompany.trim()) {
      setError("Please specify the custom company name.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/gemini/interview-prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile: studentProfile,
          company: targetCompany,
          jobRole,
          programmingLanguage
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate interview prep materials.");
      }

      const data = await response.json();
      setPrepMaterial(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during interview preparation generation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Target Criteria Selector */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md text-white shadow-lg space-y-4">
        <div>
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <Building className="w-5 h-5 text-blue-400" />
            AI Interview Prep Material Generator
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Select your target recruiter and preferred language to build custom coding questions, STAR scenario builders, and HR responses.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Recruiter</label>
            <select
              value={selectedCompany}
              onChange={(e) => {
                setSelectedCompany(e.target.value);
                const match = drives.find(d => d.companyName === e.target.value);
                if (match) setJobRole(match.jobRole);
              }}
              className="w-full text-xs p-2.5 border border-white/15 bg-slate-900 text-white rounded-xl focus:outline-none"
            >
              {drives.map(d => (
                <option className="bg-slate-900" key={d.id} value={d.companyName}>{d.companyName}</option>
              ))}
              <option className="bg-slate-900" value="Other">Custom Company...</option>
            </select>
          </div>

          {selectedCompany === "Other" && (
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Custom Recruiter Name</label>
              <input
                type="text"
                placeholder="e.g. Netflix"
                value={customCompany}
                onChange={(e) => setCustomCompany(e.target.value)}
                className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Job Role</label>
            <input
              type="text"
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value)}
              placeholder="e.g. Software Engineer"
              className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Language Preference</label>
            <select
              value={programmingLanguage}
              onChange={(e) => setProgrammingLanguage(e.target.value)}
              className="w-full text-xs p-2.5 border border-white/15 bg-slate-900 text-white rounded-xl focus:outline-none"
            >
              {studentProfile.programmingLanguages.map(lang => (
                <option className="bg-slate-900" key={lang} value={lang}>{lang}</option>
              ))}
              <option className="bg-slate-900" value="C++">C++</option>
              <option className="bg-slate-900" value="Java">Java</option>
              <option className="bg-slate-900" value="Python">Python</option>
              <option className="bg-slate-900" value="TypeScript">TypeScript</option>
              <option className="bg-slate-900" value="SQL">SQL</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={handleGeneratePrep}
            disabled={loading}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shadow-md disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Assembling Interview Guide...
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                Assemble AI Prep Pack
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs p-4 rounded-xl">
          {error}
        </div>
      )}

      {prepMaterial ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main preparation modules */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Tech interview questions */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-md space-y-4">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5 pb-2.5 border-b border-white/5 uppercase tracking-wider">
                <BrainCircuit className="w-4 h-4 text-blue-400" />
                Technical Concept Assessment
              </h3>
              <div className="space-y-3">
                {prepMaterial.techQuestions.map((item, idx) => {
                  const isExpanded = expandedTech === idx;
                  return (
                    <div key={idx} className="border border-white/10 rounded-xl p-3.5 bg-white/5 hover:bg-white/10 transition-all">
                      <button
                        onClick={() => setExpandedTech(isExpanded ? null : idx)}
                        className="w-full text-left flex justify-between items-start font-bold text-xs text-white"
                      >
                        <span>Q{idx + 1}: {item.question}</span>
                        {isExpanded ? <ChevronUp className="w-4.5 h-4.5 text-slate-400 shrink-0 ml-2" /> : <ChevronDown className="w-4.5 h-4.5 text-slate-400 shrink-0 ml-2" />}
                      </button>
                      {isExpanded && (
                        <div className="mt-3.5 pt-3 border-t border-white/5 text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-white/10">
                          <strong className="text-blue-400 block mb-1.5">Recommended Response:</strong>
                          {item.sampleAnswer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Coding questions */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-md space-y-4">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5 pb-2.5 border-b border-white/5 uppercase tracking-wider">
                <Code className="w-4 h-4 text-blue-400" />
                Data Structures & Coding Rounds
              </h3>
              <div className="space-y-3">
                {prepMaterial.codingQuestions.map((item, idx) => {
                  const isExpanded = expandedCoding === idx;
                  return (
                    <div key={idx} className="border border-white/10 rounded-xl p-3.5 bg-white/5 hover:bg-white/10 transition-all">
                      <button
                        onClick={() => setExpandedCoding(isExpanded ? null : idx)}
                        className="w-full text-left flex justify-between items-start font-bold text-xs text-white"
                      >
                        <div>
                          <strong className="text-blue-400 mr-2">[{programmingLanguage}]</strong>
                          <span>{item.title}</span>
                        </div>
                        {isExpanded ? <ChevronUp className="w-4.5 h-4.5 text-slate-400 shrink-0 ml-2" /> : <ChevronDown className="w-4.5 h-4.5 text-slate-400 shrink-0 ml-2" />}
                      </button>
                      {isExpanded && (
                        <div className="mt-3.5 pt-3 border-t border-white/5 text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-white/10 space-y-3">
                          <div>
                            <strong className="text-slate-200 block mb-1">Problem Context:</strong>
                            <p>{item.description}</p>
                          </div>
                          <div className="pt-2 border-t border-white/5">
                            <strong className="text-blue-400 block mb-1">Optimal Algorithmic Concept:</strong>
                            <p className="font-mono text-[11px] text-slate-200">{item.solutionConcept}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Behavioral questions (STAR) */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-md space-y-4">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5 pb-2.5 border-b border-white/5 uppercase tracking-wider">
                <MessageSquare className="w-4 h-4 text-blue-400" />
                Behavioral Scenarios (STAR Formulation)
              </h3>
              <div className="space-y-3">
                {prepMaterial.behavioralQuestions.map((item, idx) => {
                  const isExpanded = expandedBehavioral === idx;
                  return (
                    <div key={idx} className="border border-white/10 rounded-xl p-3.5 bg-white/5 hover:bg-white/10 transition-all">
                      <button
                        onClick={() => setExpandedBehavioral(isExpanded ? null : idx)}
                        className="w-full text-left flex justify-between items-start font-bold text-xs text-white"
                      >
                        <span>Q{idx + 1}: {item.question}</span>
                        {isExpanded ? <ChevronUp className="w-4.5 h-4.5 text-slate-400 shrink-0 ml-2" /> : <ChevronDown className="w-4.5 h-4.5 text-slate-400 shrink-0 ml-2" />}
                      </button>
                      {isExpanded && (
                        <div className="mt-3.5 pt-3 border-t border-white/5 text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-white/10">
                          <strong className="text-blue-400 block mb-1.5">Tailored Project Integration Guideline:</strong>
                          {item.starApproach}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. HR interview questions */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-md space-y-4">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5 pb-2.5 border-b border-white/5 uppercase tracking-wider">
                <HelpCircle className="w-4 h-4 text-blue-400" />
                HR & Fitment Interview Prep
              </h3>
              <div className="space-y-3">
                {prepMaterial.hrQuestions.map((item, idx) => {
                  const isExpanded = expandedHr === idx;
                  return (
                    <div key={idx} className="border border-white/10 rounded-xl p-3.5 bg-white/5 hover:bg-white/10 transition-all">
                      <button
                        onClick={() => setExpandedHr(isExpanded ? null : idx)}
                        className="w-full text-left flex justify-between items-start font-bold text-xs text-white"
                      >
                        <span>Q{idx + 1}: {item.question}</span>
                        {isExpanded ? <ChevronUp className="w-4.5 h-4.5 text-slate-400 shrink-0 ml-2" /> : <ChevronDown className="w-4.5 h-4.5 text-slate-400 shrink-0 ml-2" />}
                      </button>
                      {isExpanded && (
                        <div className="mt-3.5 pt-3 border-t border-white/5 text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-white/10">
                          <strong className="text-blue-400 block mb-1.5">Recommended Response Formulation:</strong>
                          {item.sampleAnswer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar (Aptitude & Insider Tips) */}
          <div className="space-y-6">
            {/* Aptitude Topics */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-md text-white space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-white/5">
                <BrainCircuit className="w-4 h-4 text-blue-400" />
                Critical Aptitude Modules
              </h4>
              <p className="text-[11px] text-slate-300 leading-relaxed">Focus your quantitative and logical reasoning studies on these high-frequency topics:</p>
              <ul className="space-y-2">
                {prepMaterial.aptitudeTopics.map((topic, idx) => (
                  <li key={idx} className="text-xs text-slate-200 flex items-center gap-2 font-semibold">
                    <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            {/* Recruiter Insider Tips */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-950/85 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-md space-y-4">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-white/10">
                <Award className="w-4 h-4 text-amber-400" />
                Recruiter Insider Tips
              </h4>
              <ul className="space-y-3.5">
                {prepMaterial.tips.map((tip, idx) => (
                  <li key={idx} className="text-xs text-slate-200 leading-relaxed flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-10 text-center shadow-lg text-slate-400 backdrop-blur-md flex flex-col justify-center items-center min-h-[300px]">
          <Building className="w-12 h-12 mb-3 text-slate-600" />
          <p className="text-xs font-bold uppercase tracking-wider text-slate-300">No target recruitment guide loaded yet</p>
          <p className="text-xs text-slate-400 max-w-sm mt-2 leading-relaxed">
            Select a target recruiter from the dropdown list, configure preferred coding language, and click 'Assemble AI Prep Pack'.
          </p>
        </div>
      )}
    </div>
  );
}
