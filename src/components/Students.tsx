import React, { useState } from "react";
import { Student, StudentTrend, Assessment } from "../types";
import { 
  Search, 
  Filter, 
  User, 
  Phone, 
  Calendar, 
  Award, 
  TrendingUp, 
  BookOpen, 
  CheckSquare,
  Sparkles,
  RefreshCw,
  Plus,
  ArrowLeft,
  FileText,
  AlertTriangle,
  FileSpreadsheet
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface StudentsProps {
  students: Student[];
  onUpdateObservation: (studentId: string, newObservation: string) => void;
  onUpdateAiInsight: (studentId: string, newInsight: string) => void;
  selectedStudentId: string | null;
  onSelectStudent: (studentId: string | null) => void;
  onPreloadAction: (studentId: string, view: string, tab?: string) => void;
}

export default function Students({
  students,
  onUpdateObservation,
  onUpdateAiInsight,
  selectedStudentId,
  onSelectStudent,
  onPreloadAction
}: StudentsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [gradeFilter, setGradeFilter] = useState<string>("ALL");
  const [trendFilter, setTrendFilter] = useState<string>("ALL");

  // Local state for adding a teacher observation
  const [newObsText, setNewObsText] = useState("");
  const [isRegeneratingInsight, setIsRegeneratingInsight] = useState(false);

  // Find the selected student object
  const currentStudent = students.find(s => s.id === selectedStudentId) || null;

  // Filter students
  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = gradeFilter === "ALL" || s.grade.toString() === gradeFilter;
    const matchesTrend = trendFilter === "ALL" || s.trend === trendFilter;
    return matchesSearch && matchesGrade && matchesTrend;
  });

  const handleAddObservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentStudent || !newObsText.trim()) return;
    const updatedObservations = currentStudent.teacherObservation 
      ? `${currentStudent.teacherObservation}\nNote (Added just now): ${newObsText.trim()}`
      : `Note (Added just now): ${newObsText.trim()}`;
    
    onUpdateObservation(currentStudent.id, updatedObservations);
    setNewObsText("");
  };

  const handleRegenerateInsight = async () => {
    if (!currentStudent) return;
    setIsRegeneratingInsight(true);

    try {
      const response = await fetch("/api/generate-insight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: currentStudent.name,
          strengths: currentStudent.strengths.join(", "),
          weaknesses: currentStudent.weaknesses.join(", "),
          scores: currentStudent.assessmentHistory.map(a => `${a.testName}: ${a.score}`).join(", "),
          trend: currentStudent.trend,
          attendance: `${currentStudent.attendance}%`,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.result) {
          onUpdateAiInsight(currentStudent.id, data.result);
        }
      } else {
        console.error("Failed to generate AI insight");
      }
    } catch (err) {
      console.error("Error during AI insight regeneration:", err);
    } finally {
      setIsRegeneratingInsight(false);
    }
  };

  const getTrendBadgeStyle = (trend: StudentTrend) => {
    switch (trend) {
      case "EXCELLENT":
        return "bg-emerald-150 text-emerald-800 border-emerald-300";
      case "RAPID IMPROVEMENT":
      case "IMPROVING":
        return "bg-teal-100 text-teal-800 border-teal-200";
      case "STEADY":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "INCONSISTENT":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "AT RISK":
        return "bg-rose-100 text-rose-800 border-rose-200";
      default:
        return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  return (
    <div id="students-view">
      {!currentStudent ? (
        /* STUDENTS LIST SCREEN */
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Students Roster
              </h1>
              <p className="text-sm text-slate-500">
                Search, filter, and drill down into detailed academic insights.
              </p>
            </div>
          </div>

          {/* Search and Filters Block */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-80">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                id="student-search-input"
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 hover:bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              {/* Grade Filter */}
              <div className="flex items-center space-x-1.5 text-xs text-slate-500">
                <Filter className="h-3.5 w-3.5" />
                <span className="font-medium">Grade:</span>
                <select
                  id="filter-grade-select"
                  value={gradeFilter}
                  onChange={(e) => setGradeFilter(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="ALL">All Grades</option>
                  <option value="8">Grade 8</option>
                  <option value="9">Grade 9</option>
                  <option value="10">Grade 10</option>
                </select>
              </div>

              {/* Trend Filter */}
              <div className="flex items-center space-x-1.5 text-xs text-slate-500">
                <span className="font-medium">Trend:</span>
                <select
                  id="filter-trend-select"
                  value={trendFilter}
                  onChange={(e) => setTrendFilter(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="EXCELLENT">Excellent</option>
                  <option value="IMPROVING">Improving</option>
                  <option value="RAPID IMPROVEMENT">Rapid Improvement</option>
                  <option value="STEADY">Steady</option>
                  <option value="INCONSISTENT">Inconsistent</option>
                  <option value="AT RISK">At Risk</option>
                </select>
              </div>
            </div>
          </div>

          {/* Student Grid */}
          {filteredStudents.length > 0 ? (
            <div id="student-grid" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredStudents.map((student) => {
                const latestScore = student.assessmentHistory[student.assessmentHistory.length - 1]?.score || 0;
                return (
                  <div
                    id={`student-card-${student.id}`}
                    key={student.id}
                    onClick={() => onSelectStudent(student.id)}
                    className="cursor-pointer group rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 font-display font-bold text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                          {student.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-slate-950 group-hover:text-indigo-600 transition-colors">
                            {student.name}
                          </h4>
                          <p className="text-xs text-slate-500 font-medium">Grade {student.grade} · Age {student.age}</p>
                        </div>
                      </div>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold border uppercase tracking-wider ${getTrendBadgeStyle(student.trend)}`}>
                        {student.trend}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-[11px] text-slate-600">
                      <div>
                        <span className="text-slate-400 block uppercase tracking-wider text-[9px] font-semibold">Attendance</span>
                        <span className="font-mono font-bold text-slate-800">{student.attendance}%</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block uppercase tracking-wider text-[9px] font-semibold">Homework Comp.</span>
                        <span className="font-mono font-bold text-slate-800">{student.homework}%</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                      <span className="text-slate-400 font-medium">Latest Grade: <strong className="font-mono text-slate-800">{latestScore}%</strong></span>
                      <span className="text-indigo-600 font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center space-x-0.5">
                        <span>View Profile</span>
                        <span>→</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 rounded-xl border border-dashed border-slate-300 bg-white">
              <p className="text-slate-400 font-semibold">No students matched your search criteria.</p>
              <button 
                onClick={() => { setSearchTerm(""); setGradeFilter("ALL"); setTrendFilter("ALL"); }}
                className="mt-2 text-sm text-indigo-600 font-bold hover:underline"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      ) : (
        /* STUDENT DETAILED PROFILE SCREEN */
        <div className="space-y-6">
          <button
            id="back-to-roster-btn"
            onClick={() => onSelectStudent(null)}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to students roster</span>
          </button>

          {/* Profile Header */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 border-b border-slate-100">
              <div className="flex items-center space-x-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 font-display font-bold text-xl text-indigo-600">
                  {currentStudent.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-2xl font-bold text-slate-900">{currentStudent.name}</h2>
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold border uppercase tracking-wider ${getTrendBadgeStyle(currentStudent.trend)}`}>
                      {currentStudent.trend}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">
                    Grade {currentStudent.grade} · Enrolled: {currentStudent.enrolled}
                  </p>
                </div>
              </div>

              {/* Action Buttons to Pre-Load AI Features */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  id="preload-parent-report"
                  onClick={() => onPreloadAction(currentStudent.id, "parent-reports")}
                  className="flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:border-indigo-300 hover:text-indigo-600 transition-all cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Generate Report</span>
                </button>
                <button
                  id="preload-worksheet"
                  onClick={() => onPreloadAction(currentStudent.id, "ai-teaching-tools", "worksheet")}
                  className="flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:border-indigo-300 hover:text-indigo-600 transition-all cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Remedial Worksheet</span>
                </button>
                <button
                  id="preload-quiz"
                  onClick={() => onPreloadAction(currentStudent.id, "ai-teaching-tools", "quiz")}
                  className="flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:border-indigo-300 hover:text-indigo-600 transition-all cursor-pointer"
                >
                  <CheckSquare className="h-3.5 w-3.5" />
                  <span>Create Quiz</span>
                </button>
                <button
                  id="preload-comments"
                  onClick={() => onPreloadAction(currentStudent.id, "ai-teaching-tools", "report_comments")}
                  className="flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:border-indigo-300 hover:text-indigo-600 transition-all cursor-pointer"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  <span>Report card Comments</span>
                </button>
              </div>
            </div>

            {/* Parent contact information bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 text-xs text-slate-600">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-slate-400" />
                <span><strong>Parent:</strong> {currentStudent.parentName}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-slate-400" />
                <span><strong>Phone:</strong> {currentStudent.parentPhone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <BookOpen className="h-4 w-4 text-slate-400" />
                <span><strong>Subjects:</strong> {currentStudent.subjects.join(", ")}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span><strong>Age:</strong> {currentStudent.age} Years Old</span>
              </div>
            </div>
          </div>

          {/* Three Stat Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm text-center">
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block mb-1">Attendance Record</span>
              <p className="text-2xl font-bold text-slate-900 font-display">{currentStudent.attendance}%</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm text-center">
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block mb-1">Homework Rigor</span>
              <p className="text-2xl font-bold text-slate-900 font-display">{currentStudent.homework}%</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm text-center">
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block mb-1">Latest Standing</span>
              <p className="text-2xl font-bold text-indigo-600 font-display">
                {currentStudent.assessmentHistory[currentStudent.assessmentHistory.length - 1]?.score || 0}/100
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            
            {/* LEFT BLOCK: Graphs & Assessment History Table (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Score trajectory graph */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="border-b border-slate-100 pb-3 mb-4">
                  <span className="font-display font-bold text-slate-900">Score Trajectory (Over Time)</span>
                </div>
                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={currentStudent.assessmentHistory}
                      margin={{ top: 10, right: 10, left: -25, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                      <XAxis dataKey="testName" stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <YAxis stroke="#94a3b8" domain={[0, 100]} fontSize={10} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#1e293b", borderRadius: "8px", color: "#fff", fontSize: "11px" }}
                        itemStyle={{ color: "#fff" }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="score" 
                        stroke="#4f46e5" 
                        strokeWidth={3} 
                        dot={{ r: 5, strokeWidth: 2, fill: "#fff" }}
                        activeDot={{ r: 7 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Assessment History Table */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="border-b border-slate-100 pb-3 mb-3">
                  <span className="font-display font-bold text-slate-900">Assessment History Ledger</span>
                </div>
                <table className="min-w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 font-semibold">
                      <th className="py-2">Test Description</th>
                      <th className="py-2 text-right">Score</th>
                      <th className="py-2 text-right">Performance Band</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {currentStudent.assessmentHistory.map((test, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 font-medium text-slate-700">{test.testName}</td>
                        <td className="py-2.5 text-right font-mono font-bold text-slate-900">{test.score}/100</td>
                        <td className="py-2.5 text-right">
                          <span className={`inline-flex items-center rounded-full px-1.5 py-0.25 text-[9px] font-bold ${
                            test.score >= 85 ? "bg-emerald-50 text-emerald-700" :
                            test.score >= 70 ? "bg-blue-50 text-blue-700" :
                            test.score >= 55 ? "bg-amber-50 text-amber-700" :
                            "bg-rose-50 text-rose-700"
                          }`}>
                            {test.score >= 85 ? "Distinction" :
                             test.score >= 70 ? "Proficient" :
                             test.score >= 55 ? "Passing" : "Critical"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>

            {/* RIGHT BLOCK: Diagnostics, Observations & AI Insights (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Mastery Strengths & Weaknesses */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                <div className="border-b border-slate-100 pb-2">
                  <span className="font-display font-bold text-slate-900">Subject Diagnostics</span>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider block mb-1">Key Strengths</span>
                    <div className="flex flex-wrap gap-1.5">
                      {currentStudent.strengths.map((str, i) => (
                        <span key={i} className="rounded-md bg-emerald-50 px-2 py-1 text-xs text-emerald-800 border border-emerald-100 font-medium">
                          {str}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-rose-700 font-bold uppercase tracking-wider block mb-1">Target Weaknesses</span>
                    <div className="flex flex-wrap gap-1.5">
                      {currentStudent.weaknesses.map((weak, i) => (
                        <span key={i} className="rounded-md bg-rose-50 px-2 py-1 text-xs text-rose-800 border border-rose-100 font-medium">
                          {weak}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Insights Panel with Regeneration */}
              <div className="rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-5 shadow-sm space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-br from-indigo-500 to-transparent opacity-10 blur-xl pointer-events-none" />
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center space-x-1.5">
                    <Sparkles className="h-4 w-4 text-teal-300" />
                    <span className="font-display font-bold text-white text-xs">AI Predictive Insight</span>
                  </div>
                  <button
                    onClick={handleRegenerateInsight}
                    disabled={isRegeneratingInsight}
                    className="text-[10px] text-indigo-300 hover:text-white font-bold inline-flex items-center space-x-1 disabled:opacity-40"
                  >
                    <RefreshCw className={`h-3 w-3 ${isRegeneratingInsight ? 'animate-spin' : ''}`} />
                    <span>Regenerate</span>
                  </button>
                </div>

                {isRegeneratingInsight ? (
                  <div className="py-4 space-y-2">
                    <div className="h-3 bg-slate-800 rounded animate-pulse w-3/4" />
                    <div className="h-3 bg-slate-800 rounded animate-pulse w-5/6" />
                    <div className="h-3 bg-slate-800 rounded animate-pulse w-2/3" />
                  </div>
                ) : (
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {currentStudent.aiInsight}
                  </p>
                )}
              </div>

              {/* Teacher Observations Ledger */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                <div className="border-b border-slate-100 pb-2">
                  <span className="font-display font-bold text-slate-900">Teacher Notes & Observations</span>
                </div>
                
                <div className="bg-slate-50 rounded-lg p-3 border text-xs text-slate-600 font-medium whitespace-pre-line leading-relaxed max-h-40 overflow-y-auto">
                  {currentStudent.teacherObservation}
                </div>

                <form onSubmit={handleAddObservation} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add an observation..."
                    value={newObsText}
                    onChange={(e) => setNewObsText(e.target.value)}
                    className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 flex items-center space-x-0.5 shrink-0 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Add</span>
                  </button>
                </form>
              </div>

            </div>

          </div>
        </div>
      )}
    </div>
  );
}
