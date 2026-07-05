import { useState } from "react";
import { StudentProfile, CodingProblem } from "../types";
import { 
  Compass, 
  Sparkles, 
  BookOpen, 
  Laptop, 
  FolderGit2, 
  GitFork, 
  MapIcon, 
  ExternalLink, 
  Search,
  CheckCircle,
  Loader2,
  CheckSquare
} from "lucide-react";

interface SkillGapViewProps {
  studentProfile: StudentProfile;
  codingProblems: CodingProblem[];
}

export default function SkillGapView({ studentProfile, codingProblems }: SkillGapViewProps) {
  const [desiredRole, setDesiredRole] = useState("Full Stack Developer");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Skill gap analysis state
  const [gapAnalysis, setGapAnalysis] = useState<{
    comparison: string;
    missingSkills: string[];
    recommendedCourses: { title: string; provider: string; focus: string }[];
    practicePlatforms: { name: string; focus: string }[];
    recommendedProjects: { title: string; description: string; techStack: string[] }[];
    roadmap: { phase: string; topic: string; actionItems: string[] }[];
  } | null>(null);

  // Coding practices states
  const [activeDifficulty, setActiveDifficulty] = useState<"All" | "Easy" | "Medium" | "Hard">("All");
  const [codingSearch, setCodingSearch] = useState("");

  const handleRunAnalysis = async () => {
    setLoading(true);
    setError(null);
    setGapAnalysis(null);

    try {
      const response = await fetch("/api/gemini/skill-gap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile: studentProfile,
          desiredRole
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to analyze skills.");
      }

      const data = await response.json();
      setGapAnalysis(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during skill gap analysis.");
    } finally {
      setLoading(false);
    }
  };

  // Filter coding questions
  const filteredProblems = codingProblems.filter(prob => {
    const matchesSearch = prob.title.toLowerCase().includes(codingSearch.toLowerCase()) || 
                          prob.topic.toLowerCase().includes(codingSearch.toLowerCase());
    const matchesDifficulty = activeDifficulty === "All" || prob.difficulty === activeDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  return (
    <div className="space-y-8">
      {/* Target career gap analysis selector */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md text-white shadow-lg space-y-4">
        <div>
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-blue-400" />
            AI Career Roadmap & Skill Gap Analyzer
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Evaluate your technical portfolio against real industry expectations. Discover missing credentials, custom projects, and 3-phase roadmaps.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-end">
          <div className="flex-1 space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Target Career Path</label>
            <select
              value={desiredRole}
              onChange={(e) => setDesiredRole(e.target.value)}
              className="w-full text-xs p-2.5 border border-white/15 bg-slate-900 text-white rounded-xl focus:outline-none"
            >
              <option className="bg-slate-900 text-white" value="Full Stack Developer">Full Stack Developer</option>
              <option className="bg-slate-900 text-white" value="DevOps & Site Reliability Engineer">DevOps & Site Reliability Engineer</option>
              <option className="bg-slate-900 text-white" value="Data Scientist & AI Engineer">Data Scientist & AI Engineer</option>
              <option className="bg-slate-900 text-white" value="Mobile Applications Developer (Android/iOS)">Mobile Applications Developer (Android/iOS)</option>
              <option className="bg-slate-900 text-white" value="Cloud Solutions Architect">Cloud Solutions Architect</option>
              <option className="bg-slate-900 text-white" value="Cyber Security Analyst">Cyber Security Analyst</option>
            </select>
          </div>
          <button
            onClick={handleRunAnalysis}
            disabled={loading}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold px-5 py-3 rounded-xl flex items-center gap-1.5 transition-all shadow-md disabled:opacity-50 h-[41px] cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Auditing Portfolio...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                Analyze Skill Gap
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

      {/* Skill Gap Analysis Results */}
      {gapAnalysis && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Comparison & Missing Skills */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-md text-white space-y-4">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5 pb-2.5 border-b border-white/5 uppercase tracking-wider">
                <GitFork className="w-4 h-4 text-blue-400" />
                Portfolio Alignment Summary
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 border border-white/10 rounded-xl">
                {gapAnalysis.comparison}
              </p>

              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Identified Missing Skill Blocks</h4>
                <div className="flex flex-wrap gap-1.5">
                  {gapAnalysis.missingSkills.map((skill, idx) => (
                    <span key={idx} className="bg-rose-500/15 border border-rose-500/35 text-rose-300 text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-lg">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Structured Learning Roadmap */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-md text-white space-y-4">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5 pb-2.5 border-b border-white/5 uppercase tracking-wider">
                <MapIcon className="w-4 h-4 text-blue-400" />
                Actionable 3-Phase Roadmap
              </h3>
              <div className="space-y-5 relative border-l border-white/10 ml-2.5 pl-6">
                {gapAnalysis.roadmap.map((phase, idx) => (
                  <div key={idx} className="space-y-1.5 relative">
                    {/* Ring indicator */}
                    <div className="absolute w-3 h-3 bg-blue-500 border-2 border-slate-900 rounded-full -left-[32.5px] top-1 shadow"></div>
                    <h4 className="font-extrabold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                      {phase.phase} <span className="text-[10px] font-semibold text-slate-400">| {phase.topic}</span>
                    </h4>
                    <ul className="space-y-1.5">
                      {phase.actionItems.map((item, id) => (
                        <li key={id} className="text-xs text-slate-300 flex items-start gap-1.5 pl-1">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Recommended Projects */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-md text-white space-y-4">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5 pb-2.5 border-b border-white/5 uppercase tracking-wider">
                <FolderGit2 className="w-4 h-4 text-blue-400" />
                Recommended Portfolio Projects
              </h3>
              <p className="text-xs text-slate-400">Add these specific open-source code repositories to showcase target skills in interviews:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {gapAnalysis.recommendedProjects.map((proj, idx) => (
                  <div key={idx} className="border border-white/10 rounded-xl p-4 flex flex-col justify-between bg-white/5 hover:border-white/20 transition-all">
                    <div>
                      <h4 className="font-bold text-xs text-white mb-1.5">{proj.title}</h4>
                      <p className="text-[11px] text-slate-300 leading-relaxed mb-4">{proj.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {proj.techStack.map(tech => (
                        <span key={tech} className="bg-white/10 border border-white/10 text-blue-300 text-[9px] font-mono font-bold px-2 py-0.5 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar recommendations */}
          <div className="space-y-6">
            {/* Courses and Certifications */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-md text-white space-y-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-white/5">
                <BookOpen className="w-4 h-4 text-blue-400" />
                Recommended Credentials
              </h3>
              <div className="space-y-3.5">
                {gapAnalysis.recommendedCourses.map((course, idx) => (
                  <div key={idx} className="text-xs space-y-1.5 border-b border-white/5 pb-3.5 last:border-none last:pb-0">
                    <span className="font-bold text-white block">{course.title}</span>
                    <span className="text-[9px] bg-amber-500/10 border border-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-extrabold uppercase tracking-wider inline-block">
                      {course.provider}
                    </span>
                    <p className="text-[11px] text-slate-300 leading-relaxed pt-1">Focus: {course.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Practice Platforms */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-md text-white space-y-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-white/5">
                <Laptop className="w-4 h-4 text-blue-400" />
                Platform Execution Focus
              </h3>
              <div className="space-y-3">
                {gapAnalysis.practicePlatforms.map((plat, idx) => (
                  <div key={idx} className="text-xs">
                    <span className="font-bold text-white block">{plat.name}</span>
                    <p className="text-[11px] text-slate-300 leading-relaxed mt-1">Focus Target: {plat.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {!gapAnalysis && !loading && (
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5 text-center max-w-2xl mx-auto text-xs text-blue-300 font-semibold leading-relaxed">
          Want a bespoke placement roadmap? Click the <strong className="text-white">Analyze Skill Gap</strong> action above to audit your current stack, credentials, and projects against standard criteria.
        </div>
      )}

      {/* Recommended Coding Practice Section */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg backdrop-blur-md text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <Laptop className="w-5 h-5 text-blue-400" />
              Coding Practice Sandbox (DSA Prep)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Highly curated collection of must-solve interview coding challenges across platforms.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Filter by topics..."
                value={codingSearch}
                onChange={(e) => setCodingSearch(e.target.value)}
                className="text-xs pl-9 pr-3 py-2 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:bg-slate-900 focus:outline-none"
              />
            </div>
            <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 text-xs gap-1">
              {["All", "Easy", "Medium", "Hard"].map(diff => (
                <button
                  key={diff}
                  onClick={() => setActiveDifficulty(diff as any)}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                    activeDifficulty === diff 
                      ? "bg-white/15 text-white shadow-sm" 
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProblems.map((prob, idx) => (
            <div key={idx} className="border border-white/10 rounded-2xl p-4.5 bg-white/5 hover:border-white/15 transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded border ${
                    prob.difficulty === "Easy" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" :
                    prob.difficulty === "Medium" ? "bg-amber-500/10 border-amber-500/20 text-amber-300" : "bg-rose-500/10 border-rose-500/20 text-rose-300"
                  }`}>
                    {prob.difficulty}
                  </span>
                  <span className="text-[10px] font-bold text-blue-300 font-mono">
                    {prob.topic}
                  </span>
                </div>
                <h4 className="font-extrabold text-xs text-white leading-snug">{prob.title}</h4>
              </div>

              <div className="flex items-center gap-2 mt-4 pt-3.5 border-t border-white/5 text-[10px]">
                <span className="text-slate-400 font-medium">Practice on:</span>
                {prob.leetcodeUrl && (
                  <a href={prob.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="text-amber-400 font-bold hover:text-amber-300 flex items-center gap-0.5">
                    LeetCode <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
                {prob.hackerrankUrl && (
                  <a href={prob.hackerrankUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-bold hover:text-emerald-300 flex items-center gap-0.5">
                    HackerRank <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
                {prob.geeksforgeeksUrl && (
                  <a href={prob.geeksforgeeksUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-500 font-bold hover:text-emerald-400 flex items-center gap-0.5">
                    GFG <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
