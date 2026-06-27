import React from "react";
import { Student, StudentTrend } from "../types";
import { Users, Calendar, CheckSquare, AlertTriangle, ArrowUpRight, TrendingUp, Sparkles, TrendingDown } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from "recharts";

interface DashboardProps {
  students: Student[];
  onNavigateToStudent: (studentId: string) => void;
  onNavigateToView: (view: string) => void;
}

export default function Dashboard({ students, onNavigateToStudent, onNavigateToView }: DashboardProps) {
  // Stats
  const totalStudents = students.length;
  const avgAttendance = Math.round(students.reduce((acc, curr) => acc + curr.attendance, 0) / totalStudents);
  const avgHomework = Math.round(students.reduce((acc, curr) => acc + curr.homework, 0) / totalStudents);
  const studentsAtRisk = students.filter(s => s.trend === "AT RISK").length;

  // Visual helper for trend badges
  const getTrendBadgeStyle = (trend: StudentTrend) => {
    switch (trend) {
      case "EXCELLENT":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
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

  // Mock score trajectory comparison for chart
  const chartData = students.map(s => {
    const latestScoreObj = s.assessmentHistory[s.assessmentHistory.length - 1];
    const initialScoreObj = s.assessmentHistory[0];
    return {
      name: s.name.split(" ")[0],
      "Initial Score": initialScoreObj ? initialScoreObj.score : 0,
      "Latest Score": latestScoreObj ? latestScoreObj.score : 0,
    };
  });

  return (
    <div id="dashboard-view" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Welcome back, Ananya!
          </h1>
          <p className="text-sm text-slate-500">
            Here's the latest status of your active coaching roster.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded border">
            Local Time: 2026-06-27
          </span>
        </div>
      </div>

      {/* Top Stats Block */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div id="stat-total-students" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Total Students</span>
            <p className="text-3xl font-bold text-slate-900 font-display">{totalStudents}</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
            <Users className="h-5 w-5" />
          </div>
        </div>

        {/* Card 2 */}
        <div id="stat-avg-attendance" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Avg Attendance</span>
            <p className="text-3xl font-bold text-slate-900 font-display">{avgAttendance}%</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
            <Calendar className="h-5 w-5" />
          </div>
        </div>

        {/* Card 3 */}
        <div id="stat-homework-completion" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Homework Comp.</span>
            <p className="text-3xl font-bold text-slate-900 font-display">{avgHomework}%</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600">
            <CheckSquare className="h-5 w-5" />
          </div>
        </div>

        {/* Card 4 */}
        <div id="stat-students-at-risk" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">At Risk Flags</span>
            <p className="text-3xl font-bold text-rose-600 font-display">{studentsAtRisk}</p>
          </div>
          <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${studentsAtRisk > 0 ? 'bg-rose-50 text-rose-600 animate-pulse' : 'bg-slate-50 text-slate-400'}`}>
            <AlertTriangle className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Attention / Insights Panel */}
      <div id="needs-attention-panel" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <div className="flex items-center space-x-2">
            <div className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
            <span className="font-display font-bold text-slate-900">AI Pedagogical Flags & Actionable Insights</span>
          </div>
          <button 
            onClick={() => onNavigateToView("ai-mentor")}
            className="text-indigo-600 hover:text-indigo-700 text-xs font-semibold flex items-center space-x-0.5"
          >
            <span>Consult AI Mentor</span>
            <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {/* Diya Patel */}
          <div 
            onClick={() => onNavigateToStudent("diya-patel")}
            className="cursor-pointer flex items-start space-x-3 rounded-lg border border-rose-100 bg-rose-50/40 p-3.5 hover:bg-rose-50 hover:border-rose-200 transition-all group"
          >
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-rose-100 text-rose-700">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center space-x-1.5">
                <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">Diya Patel</span>
                <span className="rounded-full bg-rose-100 px-1.5 py-0.25 text-[9px] font-bold text-rose-700 uppercase">At Risk</span>
              </div>
              <p className="text-xs text-rose-800 leading-relaxed">
                Scores and attendance both declining (71%). Recommend an immediate parent check-in call.
              </p>
            </div>
          </div>

          {/* Sara Khan */}
          <div 
            onClick={() => onNavigateToStudent("sara-khan")}
            className="cursor-pointer flex items-start space-x-3 rounded-lg border border-amber-100 bg-amber-50/40 p-3.5 hover:bg-amber-50 hover:border-amber-200 transition-all group"
          >
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-amber-100 text-amber-700">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center space-x-1.5">
                <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">Sara Khan</span>
                <span className="rounded-full bg-amber-100 px-1.5 py-0.25 text-[9px] font-bold text-amber-700 uppercase">Inconsistent</span>
              </div>
              <p className="text-xs text-amber-800 leading-relaxed">
                Volatility traced to foundational arithmetic gaps in ratios & proportion from earlier grades.
              </p>
            </div>
          </div>

          {/* Ishita Nair */}
          <div 
            onClick={() => onNavigateToStudent("ishita-nair")}
            className="cursor-pointer flex items-start space-x-3 rounded-lg border border-emerald-100 bg-emerald-50/40 p-3.5 hover:bg-emerald-50 hover:border-emerald-200 transition-all group"
          >
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-emerald-100 text-emerald-700">
              <TrendingUp className="h-4 w-4" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center space-x-1.5">
                <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">Ishita Nair</span>
                <span className="rounded-full bg-emerald-100 px-1.5 py-0.25 text-[9px] font-bold text-emerald-700 uppercase">Turnaround</span>
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                Exceptional upward momentum. Turnaround case ready to be introduced to harder, multi-step word problems.
              </p>
            </div>
          </div>

          {/* Rohan Gupta */}
          <div 
            onClick={() => onNavigateToStudent("rohan-gupta")}
            className="cursor-pointer flex items-start space-x-3 rounded-lg border border-teal-100 bg-teal-50/40 p-3.5 hover:bg-teal-50 hover:border-teal-200 transition-all group"
          >
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-teal-100 text-teal-700">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center space-x-1.5">
                <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">Rohan Gupta</span>
                <span className="rounded-full bg-indigo-100 px-1.5 py-0.25 text-[9px] font-bold text-indigo-700 uppercase">Under-challenged</span>
              </div>
              <p className="text-xs text-teal-800 leading-relaxed">
                Consistent top performer (98% attendance). Recommend Olympiad-level enrichment assignments.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Roster Overview & Chart */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Roster Overview List (8 cols on desktop) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="font-display font-bold text-slate-900">Roster Overview</span>
            <button 
              onClick={() => onNavigateToView("students")}
              className="text-indigo-600 hover:text-indigo-700 text-xs font-semibold"
            >
              Manage All Students →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-xs text-slate-600">
              <thead>
                <tr className="border-b border-slate-150 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-2.5 pb-2">Student</th>
                  <th className="py-2.5 pb-2">Grade</th>
                  <th className="py-2.5 pb-2">Attendance</th>
                  <th className="py-2.5 pb-2 text-center">Trend Indicator</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((student) => {
                  const latestScore = student.assessmentHistory[student.assessmentHistory.length - 1]?.score || 0;
                  return (
                    <tr 
                      id={`roster-row-${student.id}`}
                      key={student.id} 
                      onClick={() => onNavigateToStudent(student.id)}
                      className="group cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-3 pr-2 font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        <div className="flex items-center space-x-2.5">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-50 font-display font-bold text-[10px] text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                            {student.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <span>{student.name}</span>
                        </div>
                      </td>
                      <td className="py-3">Grade {student.grade}</td>
                      <td className="py-3 font-mono font-medium">{student.attendance}%</td>
                      <td className="py-3 text-center">
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold border ${getTrendBadgeStyle(student.trend)}`}>
                          {student.trend}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Chart (5 cols on desktop) */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
          <div className="border-b border-slate-100 pb-3 mb-4 flex items-center justify-between">
            <span className="font-display font-bold text-slate-900">Score Comparison</span>
            <span className="text-[10px] text-slate-400 font-medium">Initial vs Latest Midterm</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 5, right: 5, left: -25, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" domain={[0, 100]} fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#1e293b", borderRadius: "8px", color: "#fff", fontSize: "11px" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                <Bar dataKey="Initial Score" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Latest Score" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 text-xs text-slate-500 mt-4">
            <div className="flex items-center space-x-1 text-slate-700 font-semibold mb-0.5">
              <TrendingUp className="h-3.5 w-3.5 text-indigo-600" />
              <span>Diagnostic Assessment Insight</span>
            </div>
            <span>Average midterm grading standing across the group has scaled to <strong>77.3%</strong>, showing solid remediation growth.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
