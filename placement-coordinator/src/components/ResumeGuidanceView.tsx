import { useState } from "react";
import { StudentProfile } from "../types";
import { 
  FileText, 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  ListTodo, 
  ArrowRight, 
  Loader2, 
  ClipboardCheck, 
  TrendingUp, 
  Languages
} from "lucide-react";

interface ResumeGuidanceViewProps {
  studentProfile: StudentProfile;
}

export default function ResumeGuidanceView({ studentProfile }: ResumeGuidanceViewProps) {
  const [resumeText, setResumeText] = useState(studentProfile.resumeText || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<{
    score: number;
    missingSections: string[];
    grammarAndStyle: string[];
    projectImprovements: string[];
    atsTips: string[];
    skillRecommendations: string[];
  } | null>(null);

  const handleAutoGenerate = () => {
    const text = `${studentProfile.name}
${studentProfile.department} Student
Register Number: ${studentProfile.registerNumber}
Current CGPA: ${studentProfile.cgpa} | Graduation Year: ${studentProfile.graduationYear}

OBJECTIVE:
Highly motivated ${studentProfile.department} senior seeking full-time or internship opportunities in Software Engineering, Technical Roles, or cloud infrastructure operations.

EDUCATION:
- Bachelor of Engineering, ABC College of Engineering | Expected Graduation: ${studentProfile.graduationYear}
- Department: ${studentProfile.department}
- Current Cumulative GPA: ${studentProfile.cgpa} / 10.0

SKILLS:
- Core Skills: ${studentProfile.skills.join(", ")}
- Programming Languages: ${studentProfile.programmingLanguages.join(", ")}
- Technical Certifications: ${studentProfile.certifications.join(", ")}

PROJECTS:
${studentProfile.projects.map((p, idx) => `${idx + 1}. ${p.title} (${p.technologies.join(", ")})\n   * ${p.description}`).join("\n\n")}

INTERNSHIPS & EXPERIENCE:
${studentProfile.internships.length > 0 ? studentProfile.internships.map(i => `- ${i}`).join("\n") : "No industry internship listed yet."}

ADDITIONAL CRITERIA:
- Active Standing Arrears: ${studentProfile.standingArrears}`;

    setResumeText(text);
    setReport(null);
    setError(null);
  };

  const handleAnalyzeResume = async () => {
    if (!resumeText.trim()) {
      setError("Please paste or generate your resume text first.");
      return;
    }

    setLoading(true);
    setError(null);
    setReport(null);

    try {
      const response = await fetch("/api/gemini/resume-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to analyze resume.");
      }

      const data = await response.json();
      setReport(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during resume analysis.");
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-300 bg-emerald-500/10 border-emerald-500/20";
    if (score >= 60) return "text-amber-300 bg-amber-500/10 border-amber-500/20";
    return "text-rose-300 bg-rose-500/10 border-rose-500/20";
  };

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-400" />
            AI Resume Analyzer & ATS Optimizer
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Paste your plain-text resume or auto-compile one from your profile data, then execute the analyzer.</p>
        </div>
        <button
          onClick={handleAutoGenerate}
          className="bg-white/10 hover:bg-white/15 text-blue-300 text-xs px-4 py-2.5 rounded-xl font-bold border border-white/10 transition-all shrink-0 cursor-pointer"
        >
          Auto-Compile from Profile Data
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resume Input Editor */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md text-white shadow-lg flex flex-col">
          <div className="flex justify-between items-center mb-2.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              Resume Text Area
            </label>
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Includes projects & formatting</span>
          </div>

          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            rows={18}
            placeholder="Paste your plain-text resume here, or click the 'Auto-Compile' button to load details from your Student Profile tab..."
            className="w-full text-xs p-3.5 border border-white/15 bg-slate-900/40 text-white rounded-xl font-mono focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 flex-1 leading-relaxed"
          />

          <button
            onClick={handleAnalyzeResume}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold py-3 px-4 rounded-xl shadow-md transition-colors mt-4 flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Scanning and Scoring Resume...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                Analyze Resume with AI
              </>
            )}
          </button>
        </div>

        {/* AI Suggestions Report */}
        <div className="space-y-4">
          {error && (
            <div className="bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs p-4 rounded-xl leading-relaxed">
              {error}
            </div>
          )}

          {report ? (
            <div className="space-y-4">
              {/* Radial Score Card */}
              <div className={`border rounded-2xl p-5 flex items-center justify-between shadow-lg backdrop-blur-sm ${getScoreColor(report.score)}`}>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wide">Resume Strength Score</h3>
                  <p className="text-xs text-slate-300">Evaluating against core ATS filters, technical impact, and clear metrics.</p>
                </div>
                <div className="text-center shrink-0 ml-4">
                  <div className="text-3xl font-extrabold font-mono text-white">{report.score}<span className="text-xs text-slate-400 font-normal"> / 100</span></div>
                  <span className="text-[10px] font-bold uppercase tracking-wider block mt-0.5">
                    {report.score >= 80 ? "Highly Ready" : report.score >= 60 ? "Requires Tuning" : "Needs Revision"}
                  </span>
                </div>
              </div>

              {/* Missing Sections */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-sm space-y-3">
                <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" />
                  Missing Sections & Formatting
                </h4>
                {report.missingSections.length > 0 ? (
                  <ul className="space-y-2">
                    {report.missingSections.map((sec, idx) => (
                      <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                        <ArrowRight className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>{sec}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    All critical resume sections are correctly addressed!
                  </p>
                )}
              </div>

              {/* Grammar and Style */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-sm space-y-3">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Languages className="w-4 h-4" />
                  Vocabulary, Action Verbs & Style Suggestions
                </h4>
                <ul className="space-y-2">
                  {report.grammarAndStyle.map((sug, idx) => (
                    <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                      <ArrowRight className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{sug}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Project improvements */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-sm space-y-3">
                <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                  <ClipboardCheck className="w-4 h-4 text-blue-400" />
                  Project Bullet Improvement (STAR Format)
                </h4>
                <ul className="space-y-2">
                  {report.projectImprovements.map((sug, idx) => (
                    <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                      <ArrowRight className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{sug}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ATS Friendly Format */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-sm space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <ListTodo className="w-4 h-4 text-slate-400" />
                  ATS Match Compatibility Checklist
                </h4>
                <ul className="space-y-2">
                  {report.atsTips.map((tip, idx) => (
                    <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* In Demand Skill Recs */}
              <div className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20 rounded-2xl p-5 shadow-lg backdrop-blur-sm space-y-3">
                <h4 className="text-xs font-bold text-blue-300 uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-blue-400 animate-pulse" />
                  Recommended Career Skills to Acquire
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {report.skillRecommendations.map((skill, idx) => (
                    <span key={idx} className="bg-white/10 border border-white/10 text-blue-200 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center shadow-lg text-slate-400 h-full flex flex-col justify-center items-center backdrop-blur-md min-h-[300px]">
              <FileText className="w-12 h-12 mb-3 text-slate-600" />
              <p className="text-xs font-bold uppercase tracking-wide">Ready to evaluate your resume!</p>
              <p className="text-xs text-slate-400 max-w-sm mt-2 leading-relaxed">
                Paste your content, or click 'Auto-Compile from Profile Data' to fetch profile elements, then trigger the AI scanner.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
