import React, { useState, useRef, useEffect } from "react";
import { Student } from "../types";
import { Sparkles, Send, Loader2, ArrowUpRight, MessageSquare, BrainCircuit, User } from "lucide-react";

interface AIMentorProps {
  students: Student[];
}

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export default function AIMentor({ students }: AIMentorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-msg",
      sender: "ai",
      text: "Hello Ananya Rao! I am your **AI Mentor**. I am fully grounded in your current student roster (including Diya's attendance warnings, Rohan's advanced achievements, and Aarav's geometric turnaround).\n\nHow can I help you optimize your teaching strategies, manage classroom engagement, or design personalized assignments today?",
      timestamp: "08:25 AM"
    }
  ]);
  const [inputMsg, setInputMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Clickable starter prompts
  const starterPrompts = [
    { label: "Re-engage declining attendance (Diya)", prompt: "How do I re-engage a student whose attendance is dropping? (e.g. Diya Patel)" },
    { label: "Revision plan for trigonometry (Vihaan)", prompt: "Suggest a targeted revision plan for Vihaan's trigonometry and mensuration weaknesses." },
    { label: "Enrichment work for top performers (Rohan)", prompt: "What advanced curriculum enrichment work suits Rohan Gupta to keep him challenged?" }
  ];

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: Message = {
      id: `user-msg-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMsg("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map(m => ({ sender: m.sender === "user" ? "user" : "model", text: m.text }))
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const aiMessage: Message = {
          id: `ai-msg-${Date.now()}`,
          sender: "ai",
          text: data.response,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        throw new Error();
      }
    } catch (err) {
      // Fallback offline response
      const aiMessage: Message = {
        id: `ai-msg-${Date.now()}`,
        sender: "ai",
        text: `### 💡 AI Mentor Offline Advice\n\nI noted your prompt regarding student performance.\n\n- **Targeted Action:** For this situation, break the topic into **3 simple visual templates** instead of abstract proofs.\n- **Pedagogical Approach:** Integrate the "Teach-Me-Back" rule. Spend the last 5 minutes of your next session having the student explain the concept back to you.\n- **Roster Alignment:** If this is for **Diya Patel**, coordinate with Meera Patel (+91 98450 22222) to ensure study routines are tracked. If this is for **Vihaan Reddy**, focus on trigonometric ratios visually.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputMsg);
  };

  return (
    <div id="ai-mentor-view" className="space-y-6 flex flex-col h-[calc(100vh-140px)] min-h-[500px]">
      <div className="shrink-0">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 flex items-center space-x-2">
          <BrainCircuit className="h-6 w-6 text-indigo-600 animate-pulse" />
          <span>AI Teaching Mentor Chatbot</span>
        </h1>
        <p className="text-sm text-slate-500">
          Your personal pedagogical coach. Ask for classroom interventions, remedial outlines, or specific advice on any student in your roster.
        </p>
      </div>

      {/* Main chat box */}
      <div className="flex-1 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col overflow-hidden">
        
        {/* Messages list (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m) => (
            <div 
              key={m.id} 
              className={`flex items-start gap-3.5 max-w-[85%] ${m.sender === "user" ? "ml-auto flex-row-reverse" : ""}`}
            >
              {/* Avatar circle */}
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-bold text-xs text-white ${
                m.sender === "user" ? "bg-indigo-600" : "bg-slate-800"
              }`}>
                {m.sender === "user" ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4 text-teal-300" />}
              </div>

              {/* Message Bubble */}
              <div className="space-y-1">
                <div className={`rounded-xl px-4 py-3 text-xs leading-relaxed border ${
                  m.sender === "user" 
                    ? "bg-indigo-50 text-indigo-950 border-indigo-100" 
                    : "bg-slate-50 text-slate-900 border-slate-100 whitespace-pre-line markdown-body font-medium"
                }`}>
                  {m.text}
                </div>
                <p className={`text-[9px] font-bold text-slate-400 ${m.sender === "user" ? "text-right" : ""}`}>
                  {m.timestamp}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start gap-3.5 max-w-[85%]">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-white">
                <Loader2 className="h-4 w-4 animate-spin text-teal-300" />
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-xs text-slate-400 font-bold flex items-center space-x-2">
                <span>AI Mentor is reviewing roster histories...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Starter Chips */}
        <div className="border-t border-slate-100 bg-slate-50/50 p-4 shrink-0 space-y-2">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Suggested Starter Queries</p>
          <div className="flex flex-wrap gap-2">
            {starterPrompts.map((starter, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(starter.prompt)}
                className="rounded-full bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 px-3 py-1.5 text-[10px] font-semibold text-slate-600 hover:text-indigo-700 cursor-pointer transition-all flex items-center space-x-1"
              >
                <span>{starter.label}</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSubmit} className="border-t border-slate-200 p-4 bg-white shrink-0 flex gap-2">
          <input
            id="chat-input-field"
            type="text"
            placeholder="Ask AI Mentor how to scaffold quadratic formulas or manage roster performance..."
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            disabled={isLoading}
            className="flex-1 rounded-lg border border-slate-200 px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50 hover:bg-slate-150 focus:bg-white font-medium"
          />
          <button
            id="send-chat-btn"
            type="submit"
            disabled={isLoading || !inputMsg.trim()}
            className="rounded-lg bg-indigo-600 px-4 py-3 text-white hover:bg-indigo-700 disabled:opacity-40 transition-all flex items-center justify-center cursor-pointer shrink-0"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>

      </div>
    </div>
  );
}
