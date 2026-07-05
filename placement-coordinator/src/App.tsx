import { useState, useEffect } from "react";
import { 
  initialStudentProfile, 
  sampleDrives, 
  mockStatistics, 
  defaultFAQs, 
  recommendedProblems, 
  initialNotifications 
} from "./mockData";
import { 
  StudentProfile, 
  PlacementDrive, 
  FAQItem, 
  NotificationItem, 
  ChatMessage 
} from "./types";

// Component imports
import DashboardStats from "./components/DashboardStats";
import StudentProfileView from "./components/StudentProfileView";
import PlacementDrivesView from "./components/PlacementDrivesView";
import ResumeGuidanceView from "./components/ResumeGuidanceView";
import InterviewPrepView from "./components/InterviewPrepView";
import SkillGapView from "./components/SkillGapView";
import EmailGeneratorView from "./components/EmailGeneratorView";
import AICoordinatorChat from "./components/AICoordinatorChat";
import LoginView from "./components/LoginView";

// Icons
import { 
  LayoutDashboard, 
  User, 
  Building2, 
  FileText, 
  Award, 
  Compass, 
  Mail, 
  MessageSquare,
  Sparkles,
  RefreshCw,
  GraduationCap,
  LogOut
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem("placement_is_logged_in") === "true";
  });

  // Core global state with local storage persistence
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(() => {
    const saved = localStorage.getItem("placement_student_profile");
    return saved ? JSON.parse(saved) : initialStudentProfile;
  });

  const [drives, setDrives] = useState<PlacementDrive[]>(() => {
    const saved = localStorage.getItem("placement_drives");
    return saved ? JSON.parse(saved) : sampleDrives;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem("placement_notifications");
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [faqs, setFaqs] = useState<FAQItem[]>(() => {
    const saved = localStorage.getItem("placement_faqs");
    return saved ? JSON.parse(saved) : defaultFAQs;
  });

  // Chat agent state
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem("placement_chat_history");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "welcome",
        sender: "coordinator",
        text: `Hello ${studentProfile.name || 'Student'}! 👋 I am your college Placement Coordinator AI Agent.

I'm here to assist you through every phase of the campus recruitment process. Here is what we can do today:
• **Evaluate Eligibility**: Go to the 'Job Drives' tab to see which companies match your qualifications, or get an AI Breakdown.
• **Optimize Resumes**: Paste your profile in the 'Resume Review' tab to receive an ATS compatibility score and key recommendations.
• **Prepare for Interviews**: Generate tailormade coding, technical, and behavioral questions for companies like Google or Zoho.
• **Formulate Recruiter Emails**: Select a scenario like an offer acceptance or leave request, and generate formal draft messages.

How can I help you today? Ask me any question, or select one of the quick prompts above!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });
  const [chatLoading, setChatLoading] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("placement_student_profile", JSON.stringify(studentProfile));
  }, [studentProfile]);

  useEffect(() => {
    localStorage.setItem("placement_drives", JSON.stringify(drives));
  }, [drives]);

  useEffect(() => {
    localStorage.setItem("placement_notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("placement_faqs", JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    localStorage.setItem("placement_chat_history", JSON.stringify(chatHistory));
  }, [chatHistory]);

  const handleLogin = (profile: StudentProfile) => {
    setStudentProfile(profile);
    localStorage.setItem("placement_student_profile", JSON.stringify(profile));
    localStorage.setItem("placement_is_logged_in", "true");
    setIsLoggedIn(true);

    // Refresh chat welcome message if name is updated
    const freshChatWelcome = [
      {
        id: "welcome",
        sender: "coordinator",
        text: `Hello ${profile.name}! 👋 I am your college Placement Coordinator AI Agent.

I'm here to assist you through every phase of the campus recruitment process. Here is what we can do today:
• **Evaluate Eligibility**: Go to the 'Job Drives' tab to see which companies match your qualifications, or get an AI Breakdown.
• **Optimize Resumes**: Paste your profile in the 'Resume Review' tab to receive an ATS compatibility score and key recommendations.
• **Prepare for Interviews**: Generate tailormade coding, technical, and behavioral questions for companies like Google or Zoho.
• **Formulate Recruiter Emails**: Select a scenario like an offer acceptance or leave request, and generate formal draft messages.

How can I help you today? Ask me any question, or select one of the quick prompts above!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
    setChatHistory(freshChatWelcome as any);
    localStorage.setItem("placement_chat_history", JSON.stringify(freshChatWelcome));
  };

  const handleLogout = () => {
    localStorage.removeItem("placement_student_profile");
    localStorage.removeItem("placement_is_logged_in");
    localStorage.removeItem("placement_chat_history");
    setIsLoggedIn(false);
    window.location.reload();
  };

  const handleUpdateProfile = (newProfile: StudentProfile) => {
    setStudentProfile(newProfile);
    
    // Add warning notification if arrears > 0 or CGPA changed significantly
    if (newProfile.standingArrears > 0) {
      const activeNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        title: "Arrears Warning Update",
        message: `Profile altered: ${newProfile.standingArrears} standing arrears detected. This might automatically invalidate eligibility across top-tier recruiters.`,
        type: "deadline",
        date: new Date().toISOString().split('T')[0],
        badge: "Profile Alert"
      };
      setNotifications([activeNotif, ...notifications]);
    }
  };

  const handleAddDrive = (newDrive: PlacementDrive) => {
    setDrives([newDrive, ...drives]);
    
    // Add drive announcement notification
    const driveNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: `New Drive: ${newDrive.companyName}`,
      message: `Applications are now open for the "${newDrive.jobRole}" position. CTC Package is ${newDrive.salaryPackage}. Deadline: ${newDrive.registrationDeadline}.`,
      type: "offer",
      date: new Date().toISOString().split('T')[0],
      badge: "New Posting"
    };
    setNotifications([driveNotif, ...notifications]);
  };

  const handleAddFAQ = (newFaq: FAQItem) => {
    setFaqs([newFaq, ...faqs]);
  };

  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedHistory = [...chatHistory, userMsg];
    setChatHistory(updatedHistory);
    setChatLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedHistory }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to reach AI chat");
      }

      const data = await response.json();
      const coordinatorMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "coordinator",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistory([...updatedHistory, coordinatorMsg]);
    } catch (err: any) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "coordinator",
        text: `I apologize, but I encountered an error coordinating with the AI model: "${err.message || "Unknown error"}". Please ensure your Gemini API key is configured correctly in Secrets.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistory([...updatedHistory, errorMsg]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to restore the pristine mock placement database? This will clear any modifications.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard & Stats", icon: LayoutDashboard },
    { id: "profile", label: "Student Profile", icon: User },
    { id: "drives", label: "Job Drives & Eligibility", icon: Building2 },
    { id: "resume", label: "AI Resume Analyst", icon: FileText, premium: true },
    { id: "interview", label: "Interview Preparation", icon: Award, premium: true },
    { id: "skills", label: "Skill Gap & Practice", icon: Compass, premium: true },
    { id: "email", label: "Corporate Email Gen", icon: Mail, premium: true },
    { id: "chat", label: "AI Coordinator Chat", icon: MessageSquare, premium: true }
  ];

  if (!isLoggedIn) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col font-sans relative overflow-x-hidden">
      {/* Mesh Gradient Background Overlays */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-emerald-600/15 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Top Header */}
      <header className="bg-white/5 backdrop-blur-md border-b border-white/10 py-3.5 px-6 shrink-0 shadow-sm z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-blue-600 rounded-xl text-white shadow-md">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-white tracking-tight">College Campus Placement Hub</h1>
              <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1">
                <span>Placement AI Assistant Portal</span>
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                <span className="text-blue-400">Active</span>
              </p>
            </div>
          </div>

          {/* Student Status Badge Pill */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <div className="bg-white/10 border border-white/10 rounded-full pl-3 pr-4 py-1 flex items-center gap-2 text-slate-200 font-medium backdrop-blur-sm">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shrink-0"></div>
              <span>Logged: <strong className="text-white">{studentProfile.name}</strong> ({studentProfile.department})</span>
              <span className="bg-blue-500/20 text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono border border-blue-500/30">
                {studentProfile.cgpa.toFixed(2)} CGPA
              </span>
            </div>

            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 hover:bg-rose-500/15 border border-white/10 hover:border-rose-500/30 px-3 py-1 rounded-lg transition-all"
              title="Reset Database"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset DB</span>
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 hover:bg-rose-500/15 border border-white/10 hover:border-rose-500/30 px-3 py-1 rounded-lg transition-all"
              title="Logout Session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-4 gap-6 z-10">
        
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-1 space-y-4">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-lg space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-2 mb-3">Main Navigation</p>
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                    isActive 
                      ? "bg-white/15 text-white border border-white/15 shadow-md font-bold" 
                      : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <span className="flex items-center space-x-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? "text-blue-400" : "text-slate-400"}`} />
                    <span>{item.label}</span>
                  </span>
                  {item.premium && (
                    <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-extrabold tracking-wider ${
                      isActive ? "bg-blue-500 text-white" : "bg-white/10 text-blue-300 border border-white/5"
                    }`}>
                      AI
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Stats Sidebar Indicator */}
          <div className="bg-gradient-to-br from-slate-900/80 to-blue-950/80 text-white border border-white/15 rounded-2xl p-4 shadow-lg space-y-3.5 backdrop-blur-xl">
            <div>
              <span className="text-[9px] font-bold text-amber-400 uppercase tracking-wider block">Real-time Drive Stats</span>
              <h4 className="text-xs font-bold text-slate-100 mt-1">Recruitment Status Feed</h4>
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-white/5 border border-white/5 rounded-xl p-2.5">
                <span className="block text-[10px] text-slate-400">CTC Ceiling</span>
                <span className="text-sm font-extrabold text-emerald-400 font-mono">45 LPA</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-2.5">
                <span className="block text-[10px] text-slate-400">Total Recruits</span>
                <span className="text-sm font-extrabold text-blue-300 font-mono">285</span>
              </div>
            </div>

            <div className="text-[10px] leading-relaxed text-slate-300 border-t border-white/10 pt-2.5 flex items-center justify-between">
              <span>Next drive in 16 days</span>
              <span className="font-bold underline cursor-pointer text-blue-400 hover:text-blue-300" onClick={() => setActiveTab("drives")}>View drives</span>
            </div>
          </div>
        </aside>

        {/* Dynamic Center Workstation */}
        <main className="lg:col-span-3 space-y-6">
          {activeTab === "dashboard" && (
            <DashboardStats 
              stats={mockStatistics} 
              notifications={notifications} 
              faqs={faqs} 
              onAddFAQ={handleAddFAQ}
            />
          )}

          {activeTab === "profile" && (
            <StudentProfileView 
              profile={studentProfile} 
              onUpdateProfile={handleUpdateProfile} 
            />
          )}

          {activeTab === "drives" && (
            <PlacementDrivesView 
              drives={drives} 
              studentProfile={studentProfile} 
              onAddDrive={handleAddDrive}
            />
          )}

          {activeTab === "resume" && (
            <ResumeGuidanceView 
              studentProfile={studentProfile} 
            />
          )}

          {activeTab === "interview" && (
            <InterviewPrepView 
              studentProfile={studentProfile} 
              drives={drives}
            />
          )}

          {activeTab === "skills" && (
            <SkillGapView 
              studentProfile={studentProfile} 
              codingProblems={recommendedProblems} 
            />
          )}

          {activeTab === "email" && (
            <EmailGeneratorView 
              studentProfile={studentProfile} 
            />
          )}

          {activeTab === "chat" && (
            <AICoordinatorChat 
              chatHistory={chatHistory} 
              onSendMessage={handleSendMessage} 
              loading={chatLoading} 
            />
          )}
        </main>
      </div>

      {/* Humble, Polished Footer */}
      <footer className="bg-white/5 backdrop-blur-md border-t border-white/10 py-3 text-center text-[10px] text-slate-400 font-semibold tracking-wider uppercase shrink-0 z-10">
        © 2026 Campus Placement AI Agent system. Designed for students, officers, and recruiters.
      </footer>
    </div>
  );
}
