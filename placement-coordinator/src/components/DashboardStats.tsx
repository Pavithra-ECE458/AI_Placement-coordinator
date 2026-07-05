import React, { useState } from "react";
import { FAQItem, NotificationItem, PlacementStatistics } from "../types";
import { 
  TrendingUp, 
  Users, 
  Award, 
  DollarSign, 
  BookOpen, 
  Search, 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  FileCheck, 
  HelpCircle,
  ChevronDown,
  ChevronUp
} from "lucide-react";

interface DashboardStatsProps {
  stats: PlacementStatistics;
  notifications: NotificationItem[];
  faqs: FAQItem[];
  onAddFAQ: (faq: FAQItem) => void;
}

export default function DashboardStats({ stats, notifications, faqs, onAddFAQ }: DashboardStatsProps) {
  const [faqSearch, setFaqSearch] = useState("");
  const [selectedFaqCategory, setSelectedFaqCategory] = useState<string>("All");
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  // New FAQ Form state (Placement Officer simulation)
  const [showAddFaq, setShowAddFaq] = useState(false);
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [newCategory, setNewCategory] = useState<any>("General");

  const categories = ["All", "Eligibility", "Registration", "Documents", "Interview", "General"];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(faqSearch.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(faqSearch.toLowerCase());
    const matchesCategory = selectedFaqCategory === "All" || faq.category === selectedFaqCategory;
    return matchesSearch && matchesCategory;
  });

  const getNotifIcon = (type: string) => {
    switch (type) {
      case "deadline":
        return <Clock className="w-5 h-5 text-amber-400" />;
      case "interview":
        return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
      case "document":
        return <AlertTriangle className="w-5 h-5 text-sky-400" />;
      default:
        return <FileCheck className="w-5 h-5 text-blue-400" />;
    }
  };

  const getNotifBg = (type: string) => {
    switch (type) {
      case "deadline":
        return "bg-amber-500/10 border-amber-500/20 text-amber-200";
      case "interview":
        return "bg-emerald-500/10 border-emerald-500/20 text-emerald-200";
      case "document":
        return "bg-blue-500/10 border-blue-500/20 text-blue-200";
      default:
        return "bg-indigo-500/10 border-indigo-500/20 text-indigo-200";
    }
  };

  const handleCreateFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newAnswer.trim()) return;
    onAddFAQ({
      id: `faq-${Date.now()}`,
      question: newQuestion,
      answer: newAnswer,
      category: newCategory
    });
    setNewQuestion("");
    setNewAnswer("");
    setNewCategory("General");
    setShowAddFaq(false);
  };

  return (
    <div className="space-y-8">
      {/* 1. Placement Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md shadow-lg flex items-center space-x-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Selected Students</p>
            <h3 className="text-xl font-extrabold text-white mt-1">
              {stats.selectedStudents} <span className="text-[11px] font-normal text-slate-400">/ {stats.registeredStudents} reg</span>
            </h3>
            <div className="w-full bg-white/10 rounded-full h-1.5 mt-2.5">
              <div 
                className="bg-emerald-400 h-1.5 rounded-full shadow-[0_0_8px_rgba(52,211,153,0.5)]" 
                style={{ width: `${(stats.selectedStudents / stats.registeredStudents) * 100}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-slate-400 mt-1.5 font-medium">
              Selection Rate: <strong className="text-emerald-400">{Math.round((stats.selectedStudents / stats.registeredStudents) * 100)}%</strong>
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md shadow-lg flex items-center space-x-4">
          <div className="p-3 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Highest Package</p>
            <h3 className="text-xl font-extrabold text-white mt-1 font-mono tracking-tight">{stats.highestPackage}</h3>
            <span className="text-[11px] text-blue-400 font-semibold block mt-1.5">Google Campus Hiring</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md shadow-lg flex items-center space-x-4">
          <div className="p-3 bg-sky-500/10 text-sky-400 border border-sky-500/20 rounded-xl">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Average Package</p>
            <h3 className="text-xl font-extrabold text-white mt-1 font-mono tracking-tight">{stats.averagePackage}</h3>
            <span className="text-[11px] text-sky-400 font-semibold block mt-1.5">Top Recruiters Average</span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md shadow-lg flex items-center space-x-4">
          <div className="p-3 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-xl">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Eligible Cohort</p>
            <h3 className="text-xl font-extrabold text-white mt-1 font-mono tracking-tight">{stats.totalEligibleStudents}</h3>
            <span className="text-[11px] text-amber-400 font-semibold block mt-1.5">Overall 4th Year Cohort</span>
          </div>
        </div>
      </div>

      {/* 2. Notifications & Reminders (Campus Alerts) */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-lg">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-400" />
            Live Drive Alerts & Reminders
          </h2>
          <span className="bg-white/10 text-blue-300 text-xs px-3 py-1 rounded-full font-bold border border-white/5">
            {notifications.length} Active
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notifications.map(notif => (
            <div 
              key={notif.id} 
              className={`border rounded-2xl p-4.5 flex flex-col justify-between transition-all hover:bg-white/10 backdrop-blur-sm shadow-sm ${getNotifBg(notif.type)}`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    {getNotifIcon(notif.type)}
                    <h4 className="font-bold text-xs text-white uppercase tracking-wide truncate max-w-[150px]">{notif.title}</h4>
                  </div>
                  {notif.badge && (
                    <span className="bg-white/10 border border-white/10 text-[9px] text-slate-200 font-bold px-2 py-0.5 rounded uppercase tracking-wider whitespace-nowrap">
                      {notif.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-200 mt-2.5 leading-relaxed">{notif.message}</p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-400">
                <span>Alerted: {notif.date}</span>
                <span className="font-bold uppercase tracking-wider cursor-pointer hover:text-white transition-colors">Dismiss</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Recruitment Statistics & Department Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department-wise Chart */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-lg">
          <h3 className="text-base font-extrabold text-white mb-5 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-400" />
            Department Placement Summary
          </h3>
          <div className="space-y-4">
            {stats.departmentWise.map(dept => {
              const placementPercentage = Math.round((dept.selected / dept.registered) * 100) || 0;
              return (
                <div key={dept.department} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-300 max-w-[65%] truncate">{dept.department}</span>
                    <span className="text-white font-bold">{dept.selected} Selected ({placementPercentage}%)</span>
                  </div>
                  <div className="relative w-full bg-white/10 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                      style={{ width: `${placementPercentage}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Registered: {dept.registered}</span>
                    <span>Remaining: {dept.registered - dept.selected}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Company placements */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-lg">
          <h3 className="text-base font-extrabold text-white mb-5 flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-400" />
            Company-Wise Recruitment Leaderboard
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-white/10 text-sm">
              <thead>
                <tr className="text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-2.5">Company</th>
                  <th className="py-2.5 text-center">Selected</th>
                  <th className="py-2.5 text-right">Package Offer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {stats.companyWise.map(comp => (
                  <tr key={comp.company} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 font-semibold text-white">{comp.company}</td>
                    <td className="py-3 text-center text-slate-300 font-bold">{comp.selected}</td>
                    <td className="py-3 text-right font-mono text-emerald-400 font-extrabold">{comp.package}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 4. Interactive FAQs Finder */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-400" />
              Placement Frequently Asked Questions (FAQ)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Quick guidance on eligibility, dress codes, documents, and rules.</p>
          </div>
          <button 
            onClick={() => setShowAddFaq(!showAddFaq)}
            className="text-xs bg-white/10 text-blue-300 hover:bg-white/15 px-4.5 py-2 rounded-xl font-bold border border-white/10 transition-all shadow-sm"
          >
            {showAddFaq ? "Cancel New FAQ" : "Placement Officer Simulation: Add FAQ"}
          </button>
        </div>

        {/* Mock Placement Officer: Add FAQ Panel */}
        {showAddFaq && (
          <form onSubmit={handleCreateFaq} className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6 space-y-4 shadow-inner">
            <h4 className="text-xs font-extrabold text-blue-400 uppercase tracking-wider">New FAQ Entry (Placement Officer simulation)</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase">Question</label>
                <input 
                  type="text" 
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  placeholder="e.g. Can we bring calculators for the written aptitude test?"
                  className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase">Category</label>
                <select 
                  value={newCategory} 
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full text-xs p-2.5 border border-white/15 bg-slate-900 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option className="bg-slate-900" value="Eligibility">Eligibility</option>
                  <option className="bg-slate-900" value="Registration">Registration</option>
                  <option className="bg-slate-900" value="Documents">Documents</option>
                  <option className="bg-slate-900" value="Interview">Interview</option>
                  <option className="bg-slate-900" value="General">General</option>
                </select>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase">Answer</label>
              <textarea 
                value={newAnswer}
                onChange={(e) => setNewAnswer(e.target.value)}
                rows={2}
                placeholder="Write the response or policy guideline..."
                className="w-full text-xs p-2.5 border border-white/15 bg-slate-900/40 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 leading-relaxed"
                required
              />
            </div>
            <div className="flex justify-end">
              <button 
                type="submit"
                className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs px-5 py-2.5 rounded-xl font-bold shadow-md transition-all"
              >
                Publish FAQ
              </button>
            </div>
          </form>
        )}

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input 
              type="text" 
              placeholder="Search FAQs (e.g. dress code, resume, registration, marks)..." 
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              className="w-full text-xs pl-10 pr-4 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedFaqCategory(cat)}
                className={`text-xs px-4 py-2 rounded-xl border font-bold whitespace-nowrap transition-all ${
                  selectedFaqCategory === cat 
                    ? "bg-blue-600 border-blue-600 text-white shadow-md" 
                    : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ list */}
        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map(faq => {
              const isExpanded = expandedFaqId === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className={`border rounded-2xl transition-all duration-200 ${
                    isExpanded 
                      ? "border-blue-500/30 bg-white/10 shadow-md" 
                      : "border-white/10 hover:border-white/20 bg-white/5"
                  }`}
                >
                  <button
                    onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                    className="w-full p-4 text-left flex items-center justify-between font-bold text-xs text-white"
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <span className="bg-white/10 border border-white/10 text-slate-300 text-[9px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider font-mono">
                        {faq.category}
                      </span>
                      <span className="truncate">{faq.question}</span>
                    </span>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                  </button>
                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1.5 text-xs text-slate-300 leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-8 text-slate-400 text-xs">
              No frequently asked questions match your criteria. Try another search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
