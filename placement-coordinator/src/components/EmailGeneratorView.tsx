import { useState } from "react";
import { StudentProfile } from "../types";
import { 
  Mail, 
  Sparkles, 
  Copy, 
  Check, 
  Loader2, 
  RefreshCw
} from "lucide-react";

interface EmailGeneratorViewProps {
  studentProfile: StudentProfile;
}

export default function EmailGeneratorView({ studentProfile }: EmailGeneratorViewProps) {
  const [emailType, setEmailType] = useState("Offer Acceptance");
  const [companyName, setCompanyName] = useState("Zoho Corporation");
  const [additionalInfo, setAdditionalInfo] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedEmail, setGeneratedEmail] = useState<{ subject: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const emailTypes = [
    "Placement Registration Request",
    "Interview Attendance Confirmation",
    "Leave Request on Interview Day",
    "Offer Acceptance Email",
    "Interview Thank-You Note",
    "Recruiter Follow-up Inquiry"
  ];

  const handleGenerateEmail = async () => {
    setLoading(true);
    setError(null);
    setGeneratedEmail(null);
    setCopied(false);

    try {
      const response = await fetch("/api/gemini/email-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          emailType,
          studentName: studentProfile.name,
          registerNumber: studentProfile.registerNumber,
          companyName,
          additionalInfo
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate email.");
      }

      const data = await response.json();
      setGeneratedEmail(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during email generation.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedEmail) return;
    const fullText = `Subject: ${generatedEmail.subject}\n\n${generatedEmail.body}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      {/* Configuration Form */}
      <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md text-white shadow-lg space-y-4 h-fit">
        <div>
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <Mail className="w-5 h-5 text-blue-400" />
            AI Professional Email Generator
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Quickly construct recruiter-safe, highly polite corporate emails. Generates placeholders for manual tuning.</p>
        </div>

        <div className="space-y-3.5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Purpose / Type</label>
            <select
              value={emailType}
              onChange={(e) => setEmailType(e.target.value)}
              className="w-full text-xs p-2.5 border border-white/15 bg-slate-900 text-white rounded-xl focus:outline-none"
            >
              {emailTypes.map(type => (
                <option className="bg-slate-900" key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Company Name</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Zoho Corporation"
              className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Additional Custom Details</label>
            <textarea
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)}
              rows={4}
              placeholder="e.g. Include that I received the offer on July 2nd, or mention that the interview is scheduled for 10 AM..."
              className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 leading-relaxed"
            />
          </div>
        </div>

        <button
          onClick={handleGenerateEmail}
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold py-3 px-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Generating Formal Draft...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              Generate Professional Email
            </>
          )}
        </button>
      </div>

      {/* Draft Workspace */}
      <div className="lg:col-span-3 space-y-4">
        {error && (
          <div className="bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs p-4 rounded-xl leading-relaxed">
            {error}
          </div>
        )}

        {generatedEmail ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl shadow-lg overflow-hidden flex flex-col h-[500px] backdrop-blur-md text-white">
            {/* Header bar */}
            <div className="bg-slate-900/40 border-b border-white/10 p-4 flex justify-between items-center shrink-0">
              <span className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-blue-400" />
                Recruiter Draft Sandbox
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handleGenerateEmail}
                  className="p-1.5 hover:bg-white/10 text-slate-300 rounded transition-all cursor-pointer"
                  title="Regenerate Draft"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleCopy}
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Draft
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Email representation content */}
            <div className="p-5 overflow-y-auto space-y-4 flex-1 text-xs text-slate-200 leading-relaxed font-sans">
              <div className="border-b border-white/10 pb-3 space-y-1.5">
                <div>
                  <span className="font-bold text-slate-400 mr-2 uppercase tracking-wider">Subject:</span>
                  <span className="font-bold text-white">{generatedEmail.subject}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-400 mr-2 uppercase tracking-wider">From:</span>
                  <span className="font-mono text-blue-300 font-bold">{studentProfile.name.toLowerCase().replace(/\s+/g, "")}@college.edu</span>
                </div>
              </div>

              <div className="whitespace-pre-wrap pt-2 bg-slate-900/45 p-4 border border-white/10 rounded-xl font-mono leading-relaxed text-slate-200">
                {generatedEmail.body}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center shadow-lg text-slate-400 h-[380px] flex flex-col justify-center items-center backdrop-blur-md">
            <Mail className="w-12 h-12 mb-3 text-slate-600" />
            <p className="text-xs font-bold uppercase tracking-wider text-slate-300">Ready to compile corporate drafts</p>
            <p className="text-xs text-slate-400 max-w-sm mt-2 leading-relaxed">
              Configure target corporate name and criteria on the left, then trigger 'Generate Professional Email' to draft recruiter-safe copy.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
