import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { 
  Send, 
  Sparkles, 
  User, 
  Loader2, 
  Bookmark
} from "lucide-react";

interface AICoordinatorChatProps {
  chatHistory: ChatMessage[];
  onSendMessage: (text: string) => void;
  loading: boolean;
}

export default function AICoordinatorChat({ chatHistory, onSendMessage, loading }: AICoordinatorChatProps) {
  const [inputText, setInputText] = useState("");
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;
    onSendMessage(inputText.trim());
    setInputText("");
  };

  const samplePrompts = [
    "What is the formal dress code for placement drives?",
    "Can you give me Zoho MTS preparation strategies?",
    "What original semesters mark sheets do I need to bring?",
    "Does standing arrears affect Google eligibility?"
  ];

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl shadow-lg flex flex-col h-[600px] overflow-hidden backdrop-blur-md text-white">
      {/* Title Bar */}
      <div className="bg-slate-900/45 border-b border-white/10 p-4 flex justify-between items-center shrink-0">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white/10 border border-white/10 rounded-xl">
            <Sparkles className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-white">AI Placement Coordinator</h2>
            <p className="text-[11px] text-slate-400">Ask any questions regarding campus recruitment policies, dress codes, or documents</p>
          </div>
        </div>
        <span className="bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
          Agent Online
        </span>
      </div>

      {/* Suggested quick pills */}
      {chatHistory.length <= 1 && (
        <div className="p-4 bg-white/5 border-b border-white/10 space-y-2.5 shrink-0">
          <p className="text-[10px] font-bold text-blue-300 uppercase tracking-wider flex items-center gap-1.5">
            <Bookmark className="w-3.5 h-3.5" />
            Quick FAQ Questions & Advice
          </p>
          <div className="flex flex-wrap gap-1.5">
            {samplePrompts.map(prompt => (
              <button
                key={prompt}
                onClick={() => onSendMessage(prompt)}
                disabled={loading}
                className="text-[11px] bg-white/5 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white px-3 py-1.5 rounded-xl transition-all font-bold disabled:opacity-50 text-left cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatHistory.map((msg) => {
          const isUser = msg.sender === "user";
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 max-w-[85%] ${
                isUser ? "ml-auto flex-row-reverse" : "mr-auto"
              }`}
            >
              <div className={`p-2 rounded-xl shrink-0 ${
                isUser ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white" : "bg-white/10 text-white border border-white/10"
              }`}>
                {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-blue-400" />}
              </div>
              
              <div className={`p-3.5 rounded-2xl text-xs leading-relaxed space-y-2 shadow-md ${
                isUser ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-tr-none border border-blue-500/35" : "bg-white/10 border border-white/10 rounded-tl-none text-slate-200"
              }`}>
                <div className="whitespace-pre-line prose max-w-none text-[12px]">
                  {msg.text}
                </div>
                <div className={`text-[9px] text-right ${isUser ? "text-indigo-200" : "text-slate-400 font-semibold"}`}>
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {/* Loading state bubble */}
        {loading && (
          <div className="flex items-start gap-3 max-w-[80%]">
            <div className="p-2 bg-white/10 border border-white/10 text-white rounded-xl shrink-0">
              <Sparkles className="w-4 h-4 text-blue-400 animate-spin" />
            </div>
            <div className="bg-white/5 border border-white/10 p-3.5 rounded-2xl rounded-tl-none shadow-md flex items-center space-x-2 text-xs text-slate-400">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" />
              <span>Coordinator is thinking...</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Message Input Form */}
      <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-slate-900/40 flex gap-2 shrink-0">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask me anything, e.g. What is the dress code? Or Zoho preparation tips..."
          className="flex-1 text-xs p-3.5 border border-white/15 bg-slate-900/65 text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !inputText.trim()}
          className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white p-3.5 rounded-xl shadow-md transition-all disabled:opacity-50 cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
