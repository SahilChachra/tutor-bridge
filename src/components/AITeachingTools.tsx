import React, { useState, useEffect } from "react";
import { Student } from "../types";
import { 
  Sparkles, 
  BookOpen, 
  CheckSquare, 
  FileText, 
  FileSpreadsheet, 
  Presentation, 
  Copy, 
  Check, 
  Loader2, 
  AlertCircle,
  HelpCircle
} from "lucide-react";

interface AITeachingToolsProps {
  students: Student[];
  preloadedStudentId: string | null;
  preloadedTab: string | null;
  onClearPreload: () => void;
}

type ToolTab = "lesson_plan" | "worksheet" | "quiz" | "assignment" | "report_comments" | "presentation";

export default function AITeachingTools({ 
  students, 
  preloadedStudentId, 
  preloadedTab, 
  onClearPreload 
}: AITeachingToolsProps) {
  const [activeTab, setActiveTab] = useState<ToolTab>("lesson_plan");

  // Form inputs
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [subject, setSubject] = useState("Mathematics");
  const [grade, setGrade] = useState("9");
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState("60 minutes");
  const [difficulty, setDifficulty] = useState("Medium");
  const [questionCount, setQuestionCount] = useState("5");
  const [questionType, setQuestionType] = useState("Mixed (MCQ & Short Answer)");

  // Outputs
  const [outputs, setOutputs] = useState<{ [key in ToolTab]?: string }>({});
  const [loading, setLoading] = useState<{ [key in ToolTab]?: boolean }>({});
  const [copied, setCopied] = useState<{ [key in ToolTab]?: boolean }>({});
  const [error, setError] = useState<{ [key in ToolTab]?: string }>({});

  // Handle preloading actions
  useEffect(() => {
    if (preloadedStudentId) {
      setSelectedStudentId(preloadedStudentId);
      const studentObj = students.find(s => s.id === preloadedStudentId);
      if (studentObj) {
        setGrade(studentObj.grade.toString());
        // Set a smart default topic based on the student's weaknesses
        if (studentObj.weaknesses.length > 0) {
          // Clean up string like "Geometry (circle theorems)" -> "Geometry Circle Theorems"
          const cleanTopic = studentObj.weaknesses[0].replace(/[\(\)]/g, "");
          setTopic(cleanTopic);
        }
      }
    }
    if (preloadedTab) {
      setActiveTab(preloadedTab as ToolTab);
    }
    onClearPreload();
  }, [preloadedStudentId, preloadedTab]);

  // Handle student selection change to pre-populate weaknesses
  const handleStudentSelect = (studentId: string) => {
    setSelectedStudentId(studentId);
    if (!studentId) return;
    const studentObj = students.find(s => s.id === studentId);
    if (studentObj) {
      setGrade(studentObj.grade.toString());
      if (studentObj.weaknesses.length > 0) {
        const cleanTopic = studentObj.weaknesses[0].replace(/[\(\)]/g, "");
        setTopic(cleanTopic);
      }
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const currentTab = activeTab;

    setLoading(prev => ({ ...prev, [currentTab]: true }));
    setError(prev => ({ ...prev, [currentTab]: "" }));

    const studentObj = students.find(s => s.id === selectedStudentId);

    try {
      const response = await fetch("/api/generate-tool", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolType: currentTab,
          studentName: studentObj ? studentObj.name : undefined,
          topic,
          grade,
          subject,
          duration,
          difficulty,
          questionCount,
          questionType,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setOutputs(prev => ({ ...prev, [currentTab]: data.result }));
      } else {
        throw new Error("Unable to generate content. Please try again.");
      }
    } catch (err: any) {
      setError(prev => ({ ...prev, [currentTab]: err.message || "Failed to call Gemini AI." }));
    } finally {
      setLoading(prev => ({ ...prev, [currentTab]: false }));
    }
  };

  const handleCopy = (text: string) => {
    const currentTab = activeTab;
    navigator.clipboard.writeText(text);
    setCopied(prev => ({ ...prev, [currentTab]: true }));
    setTimeout(() => {
      setCopied(prev => ({ ...prev, [currentTab]: false }));
    }, 2000);
  };

  return (
    <div id="ai-tools-view" className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 flex items-center space-x-2">
          <Sparkles className="h-6 w-6 text-indigo-600" />
          <span>AI Teaching Tools Suite</span>
        </h1>
        <p className="text-sm text-slate-500">
          Supercharge your curriculum. Generate customized worksheets, scaffolded lesson plans, diagnostic quizzes, report comments, and outlines.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT BAR: Tool Select & Inputs (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Tool tab select card */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2">Select Generator</span>
            <div className="space-y-1">
              {[
                { id: "lesson_plan", label: "Lesson Plan Generator", icon: BookOpen },
                { id: "worksheet", label: "Remedial Worksheet", icon: Sparkles, premium: false },
                { id: "quiz", label: "Diagnostic Quiz Creator", icon: CheckSquare },
                { id: "assignment", label: "Assignment Builder", icon: FileText },
                { id: "report_comments", label: "Report-Card Comments", icon: FileSpreadsheet },
                { id: "presentation", label: "Presentation Slide Outlines", icon: Presentation, premium: true },
              ].map(t => {
                const Icon = t.icon;
                return (
                  <button
                    id={`tool-tab-${t.id}`}
                    key={t.id}
                    onClick={() => { setActiveTab(t.id as ToolTab); }}
                    className={`w-full flex items-center justify-between rounded-lg px-3.5 py-2.5 text-xs font-semibold tracking-tight transition-all text-left border ${
                      activeTab === t.id
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-100"
                        : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200/60"
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Icon className="h-4 w-4" />
                      <span>{t.label}</span>
                    </div>
                    {t.premium && (
                      <span className={`inline-flex items-center rounded-full px-1.5 py-0.25 text-[8px] font-bold uppercase tracking-wider ${
                        activeTab === t.id ? 'bg-indigo-500 text-teal-300' : 'bg-indigo-100 text-indigo-800'
                      }`}>
                        Premium
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form generator parameters */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <form onSubmit={handleGenerate} className="space-y-4">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block border-b border-slate-100 pb-2">
                Generator Parameters
              </span>

              {/* Student pre-selection (Only for Worksheet and Report Comments) */}
              {(activeTab === "worksheet" || activeTab === "report_comments") && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Target Student</label>
                  <select
                    id="tool-student-select"
                    value={selectedStudentId}
                    onChange={(e) => handleStudentSelect(e.target.value)}
                    className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-medium"
                    required
                  >
                    <option value="">Select Student...</option>
                    {students.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name} (Grade {s.grade} · {s.trend})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Common Inputs */}
              {activeTab !== "report_comments" && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Topic / Chapter</label>
                  <input
                    id="tool-topic-input"
                    type="text"
                    placeholder="e.g. Quadratic Equations, Circle Theorems, Optics"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-medium"
                    required
                  />
                </div>
              )}

              {activeTab !== "worksheet" && activeTab !== "report_comments" && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Subject</label>
                    <select
                      id="tool-subject-select"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                    >
                      <option value="Mathematics">Mathematics</option>
                      <option value="Physics">Physics</option>
                      <option value="Chemistry">Chemistry</option>
                      <option value="Science">Science</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Grade Level</label>
                    <select
                      id="tool-grade-select"
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                      className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                    >
                      <option value="8">Grade 8</option>
                      <option value="9">Grade 9</option>
                      <option value="10">Grade 10</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Tool specific configurations */}
              {activeTab === "lesson_plan" && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Lesson Duration</label>
                  <select
                    id="tool-duration-select"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  >
                    <option value="45 minutes">45 minutes</option>
                    <option value="60 minutes">60 minutes</option>
                    <option value="90 minutes">90 minutes</option>
                  </select>
                </div>
              )}

              {activeTab === "worksheet" && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Difficulty Tier</label>
                  <select
                    id="tool-difficulty-select"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  >
                    <option value="Slightly Simpler (Base Remedial)">Slightly Simpler (Base Remedial)</option>
                    <option value="Medium">Medium</option>
                    <option value="Advanced Challenge">Advanced Challenge</option>
                  </select>
                </div>
              )}

              {(activeTab === "quiz" || activeTab === "worksheet") && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Question Count</label>
                    <select
                      id="tool-questions-select"
                      value={questionCount}
                      onChange={(e) => setQuestionCount(e.target.value)}
                      className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                    >
                      <option value="3">3 Questions</option>
                      <option value="5">5 Questions</option>
                      <option value="10">10 Questions</option>
                    </select>
                  </div>
                  {activeTab === "quiz" && (
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Question Type</label>
                      <select
                        id="tool-qtype-select"
                        value={questionType}
                        onChange={(e) => setQuestionType(e.target.value)}
                        className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                      >
                        <option value="Multiple Choice Questions (MCQ)">Multiple Choice (MCQ)</option>
                        <option value="Short Analytical Answer">Short Answer</option>
                        <option value="Mixed (MCQ & Short Answer)">Mixed</option>
                      </select>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "assignment" && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Rigor / Challenge Level</label>
                  <select
                    id="tool-assignment-difficulty"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  >
                    <option value="Review & Consolidate">Review & Consolidate</option>
                    <option value="Medium">Medium Standard</option>
                    <option value="Olympiad Preparation / Advanced">Olympiad Preparation / Advanced</option>
                  </select>
                </div>
              )}

              <button
                id="generate-tool-btn"
                type="submit"
                disabled={loading[activeTab]}
                className="w-full py-3 px-4 border border-transparent rounded-lg shadow-md text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                {loading[activeTab] ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Contacting Gemini Model...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 text-teal-300" />
                    <span>Generate custom content</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

        {/* RIGHT AREA: Visual Output (7 cols) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between min-h-[500px]">
          
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4 shrink-0">
            <span className="font-display font-bold text-slate-900 uppercase text-xs tracking-wider">Generated Output Playground</span>
            {outputs[activeTab] && (
              <button
                id="copy-output-btn"
                onClick={() => handleCopy(outputs[activeTab]!)}
                className="text-xs font-semibold text-slate-600 hover:text-indigo-600 inline-flex items-center space-x-1 border rounded px-2.5 py-1.5 bg-slate-50 hover:bg-white cursor-pointer transition-colors"
              >
                {copied[activeTab] ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-bold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Markdown</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto max-h-[550px] pr-2 text-xs leading-relaxed space-y-4">
            {loading[activeTab] ? (
              <div className="flex flex-col items-center justify-center h-full py-20 text-slate-400 space-y-4">
                <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
                <div className="text-center space-y-1 max-w-sm">
                  <p className="font-bold text-slate-700">Gemini is structuring your material...</p>
                  <p className="text-[10px] text-slate-400">Referencing historical metrics and weaknesses dynamically to customize outline guidelines.</p>
                </div>
              </div>
            ) : error[activeTab] ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-10 space-y-2">
                <AlertCircle className="h-8 w-8 text-rose-500" />
                <h5 className="font-bold text-slate-800">API Pipeline Failure</h5>
                <p className="text-[11px] text-slate-500 max-w-xs">{error[activeTab]}</p>
              </div>
            ) : outputs[activeTab] ? (
              /* Render Markdown beautifully in custom CSS style blocks */
              <div id="output-rendered-text" className="whitespace-pre-line text-slate-800 font-medium leading-relaxed prose prose-slate">
                {outputs[activeTab]}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 py-20 text-center space-y-3">
                <div className="h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                  <HelpCircle className="h-6 w-6" />
                </div>
                <div className="max-w-xs">
                  <p className="font-bold text-slate-600">No output generated yet</p>
                  <p className="text-[10px]">Select parameters on the left and tap "Generate custom content" to initiate the Gemini generator.</p>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 pt-3 mt-4 text-[10px] text-slate-400 shrink-0">
            *Outputs can be copied directly to your clipboard to paste into word documents, school files, or chat messaging.
          </div>

        </div>
      </div>
    </div>
  );
}
