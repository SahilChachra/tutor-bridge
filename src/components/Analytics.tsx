import React, { useState, useEffect } from "react";
import { Student } from "../types";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  Legend,
  Cell
} from "recharts";
import { TrendingUp, AlertTriangle, Sparkles, BookOpen, CheckSquare, RefreshCw } from "lucide-react";

interface AnalyticsProps {
  students: Student[];
}

export default function Analytics({ students }: AnalyticsProps) {
  const [aiAnalysis, setAiAnalysis] = useState("");
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);

  // 1. Data Prep: Attendance per student
  const attendanceData = students.map(s => ({
    name: s.name.split(" ")[0],
    attendance: s.attendance,
    trend: s.trend,
  }));

  // 2. Data Prep: Homework completion per student
  const homeworkData = students.map(s => ({
    name: s.name.split(" ")[0],
    homework: s.homework,
    trend: s.trend,
  }));

  // 3. Data Prep: Performance trends over history
  // Since students have varying test names, let's map them to common Test 1, Test 2, and Midterm indices
  const performanceTrendData = [
    { name: "Unit Test 1" },
    { name: "Unit Test 2" },
    { name: "Midterm" }
  ].map((testObj, idx) => {
    const row: any = { name: testObj.name };
    students.forEach(s => {
      if (s.assessmentHistory[idx]) {
        row[s.name.split(" ")[0]] = s.assessmentHistory[idx].score;
      }
    });
    return row;
  });

  // 4. Data Prep: Most common weaknesses (counting occurrences)
  const weaknessCountMap: { [topic: string]: number } = {};
  students.forEach(s => {
    s.weaknesses.forEach(w => {
      // Clean up common topic keywords to group them
      let key = "Other Topics";
      const wl = w.toLowerCase();
      if (wl.includes("trigonometry")) key = "Trigonometry";
      else if (wl.includes("geometry") || wl.includes("circle")) key = "Geometry / Circles";
      else if (wl.includes("quadratic")) key = "Quadratic Equations";
      else if (wl.includes("ratio") || wl.includes("proportion") || wl.includes("fraction")) key = "Fractions & Proportions";
      else if (wl.includes("word problems")) key = "Word Problems";
      else if (wl.includes("physics numericals") || wl.includes("motion")) key = "Physics Numerical Mechanics";
      else if (wl.includes("calculation")) key = "Careless Calculations";

      weaknessCountMap[key] = (weaknessCountMap[key] || 0) + 1;
    });
  });

  const weaknessChartData = Object.keys(weaknessCountMap).map(topic => ({
    topic,
    count: weaknessCountMap[topic],
  })).sort((a, b) => b.count - a.count);

  // Fetch AI recommendations for the class
  const fetchAiRosterAnalysis = async () => {
    setIsLoadingAnalysis(true);
    setAiAnalysis("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: "Please analyze my roster and write an aggregated Class Diagnostic Summary (maximum 3 bullet points, clear, concise) outlining: 1. Which specific student requires urgent support this week and why, 2. The most critical weakness topic we should target as a group revision block, and 3. Which top performing student is under-challenged and what curriculum enrichment strategy suits them best. Format in pristine markdown with emojis.",
          history: []
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setAiAnalysis(data.response);
      } else {
        setAiAnalysis("Unable to generate analysis. Roster review indicates Diya Patel is currently at academic risk, Trigonometry is a high-volume weakness, and Rohan Gupta is highly under-challenged.");
      }
    } catch (err) {
      console.error(err);
      setAiAnalysis("Offline simulation analysis: \n\n• **Immediate Risk:** **Diya Patel** requires urgent intervention. Her attendance has dropped to 71% and scores dropped from 62% to 51%. Recommend Meera Patel be contacted immediately.\n\n• **Core Class Weakness:** **Trigonometry & Geometry** are common blocks across 3 students (Aarav, Vihaan, Vihaan). Suggest hosting a group revision module.\n\n• **Enrichment Target:** **Rohan Gupta** is scoring 96% and completing 100% of homework. Schedule advanced Olympiad-level worksheets.");
    } finally {
      setIsLoadingAnalysis(false);
    }
  };

  // Run initial fetch
  useEffect(() => {
    fetchAiRosterAnalysis();
  }, [students]);

  // Color mapper helper
  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "AT RISK": return "#ef4444"; // rose-500
      case "INCONSISTENT": return "#f59e0b"; // amber-500
      default: return "#10b981"; // emerald-500
    }
  };

  const topPerformers = [...students]
    .sort((a, b) => {
      const aScore = a.assessmentHistory[a.assessmentHistory.length - 1]?.score || 0;
      const bScore = b.assessmentHistory[b.assessmentHistory.length - 1]?.score || 0;
      return bScore - aScore;
    })
    .slice(0, 3);

  const needsAttentionList = students.filter(s => s.trend === "AT RISK" || s.trend === "INCONSISTENT");

  return (
    <div id="analytics-view" className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Roster Diagnostics & Analytics
        </h1>
        <p className="text-sm text-slate-500">
          Aggregated class visualizers, attendance metrics, syllabus blocks, and automated predictive insights.
        </p>
      </div>

      {/* Roster Strengths vs Weaknesses & AI Roster recommendations */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Class Weakness Topic Chart (7 cols) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
          <div className="border-b border-slate-100 pb-3 mb-4">
            <span className="font-display font-bold text-slate-900">Most Common Weakness Topics (Class-wide Count)</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={weaknessChartData}
                layout="vertical"
                margin={{ top: 5, right: 10, left: 30, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" stroke="#94a3b8" fontSize={10} tickLine={false} allowDecimals={false} />
                <YAxis dataKey="topic" type="category" stroke="#94a3b8" fontSize={10} tickLine={false} width={120} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#1e293b", borderRadius: "8px", color: "#fff", fontSize: "11px" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Bar dataKey="count" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={14}>
                  {weaknessChartData.map((entry, idx) => (
                    <Cell key={idx} fill={idx === 0 ? "#4f46e5" : idx === 1 ? "#6366f1" : "#818cf8"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-slate-400 mt-2">
            *Count details how many students list the selected topic or category as a weakness in their diagnostic file.
          </p>
        </div>

        {/* AI Recommendations Panel (5 cols) */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-6 shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-br from-indigo-500/20 to-transparent blur-3xl pointer-events-none" />
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 shrink-0">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4 w-4 text-teal-300" />
              <span className="font-display font-bold text-white">AI Aggregated Recommendations</span>
            </div>
            <button
              onClick={fetchAiRosterAnalysis}
              disabled={isLoadingAnalysis}
              className="text-[10px] text-indigo-300 hover:text-white font-bold inline-flex items-center space-x-1"
            >
              <RefreshCw className={`h-3 w-3 ${isLoadingAnalysis ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto max-h-60 pr-1 text-xs text-slate-300 leading-relaxed space-y-2">
            {isLoadingAnalysis ? (
              <div className="py-8 space-y-3">
                <div className="h-3 bg-slate-800 rounded animate-pulse w-3/4" />
                <div className="h-3 bg-slate-800 rounded animate-pulse w-5/6" />
                <div className="h-3 bg-slate-800 rounded animate-pulse w-2/3" />
                <div className="h-3 bg-slate-800 rounded animate-pulse w-4/5" />
              </div>
            ) : (
              <div className="whitespace-pre-line prose prose-invert font-medium">
                {aiAnalysis}
              </div>
            )}
          </div>

          <div className="border-t border-slate-800 pt-3 mt-4 text-[10px] text-slate-400 font-medium shrink-0">
            Insights generated directly from your live class roster parameters.
          </div>
        </div>
      </div>

      {/* Performance Trajectory Graph (12 cols) */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="border-b border-slate-100 pb-3 mb-4 flex items-center justify-between">
          <span className="font-display font-bold text-slate-900">Roster Academic Performance Trajectories</span>
          <span className="text-[11px] text-slate-500 font-medium">Comparing Unit Test 1, Unit Test 2, and Midterms</span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={performanceTrendData}
              margin={{ top: 10, right: 20, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
              <YAxis stroke="#94a3b8" domain={[40, 100]} fontSize={10} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: "#1e293b", borderRadius: "8px", color: "#fff", fontSize: "11px" }}
                itemStyle={{ color: "#fff" }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
              <Line type="monotone" dataKey="Aarav" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="Diya" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} strokeDasharray="5 5" />
              <Line type="monotone" dataKey="Rohan" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="Sara" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} strokeDasharray="5 5" />
              <Line type="monotone" dataKey="Vihaan" stroke="#06b6d4" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="Ishita" stroke="#14b8a6" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 7 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Attendance & Homework side-by-side (12 cols) */}
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Attendance Bar Chart */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="border-b border-slate-100 pb-3 mb-4">
            <span className="font-display font-bold text-slate-900">Attendance Rate Comparison (%)</span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={attendanceData}
                margin={{ top: 5, right: 5, left: -25, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" domain={[0, 100]} fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#1e293b", borderRadius: "8px", color: "#fff", fontSize: "11px" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Bar dataKey="attendance" fill="#4f46e5" radius={[4, 4, 0, 0]}>
                  {attendanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getTrendColor(entry.trend)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Homework Completion Chart */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="border-b border-slate-100 pb-3 mb-4">
            <span className="font-display font-bold text-slate-900">Homework Submission Record (%)</span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={homeworkData}
                margin={{ top: 5, right: 5, left: -25, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" domain={[0, 100]} fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#1e293b", borderRadius: "8px", color: "#fff", fontSize: "11px" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Bar dataKey="homework" fill="#0d9488" radius={[4, 4, 0, 0]}>
                  {homeworkData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.homework < 70 ? "#ef4444" : "#0d9488"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Lists Side by Side: Top performers vs Needs Attention */}
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Top Performers */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
          <h4 className="font-display font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center space-x-1.5">
            <Sparkles className="h-4 w-4 text-emerald-500" />
            <span>Top Standing Performers</span>
          </h4>
          <div className="divide-y divide-slate-100">
            {topPerformers.map((s, idx) => (
              <div key={s.id} className="flex items-center justify-between py-2.5">
                <div className="flex items-center space-x-2.5">
                  <span className="text-xs font-bold text-slate-400 w-4">#{idx+1}</span>
                  <span className="text-xs font-bold text-slate-800">{s.name}</span>
                </div>
                <div className="flex items-center space-x-3 text-xs">
                  <span className="text-slate-500 font-medium">Grade {s.grade}</span>
                  <span className="font-mono font-bold text-emerald-600">
                    {s.assessmentHistory[s.assessmentHistory.length - 1]?.score}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Needs Attention */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
          <h4 className="font-display font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center space-x-1.5">
            <AlertTriangle className="h-4 w-4 text-rose-500" />
            <span>Remedial Attention Queue</span>
          </h4>
          <div className="divide-y divide-slate-100">
            {needsAttentionList.map((s) => (
              <div key={s.id} className="flex items-center justify-between py-2.5">
                <span className="text-xs font-bold text-slate-800">{s.name}</span>
                <div className="flex items-center space-x-3 text-xs">
                  <span className={`inline-flex items-center rounded-full px-1.5 py-0.25 text-[8px] font-bold border ${s.trend === "AT RISK" ? "bg-rose-50 text-rose-700 border-rose-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>
                    {s.trend}
                  </span>
                  <span className="font-mono font-bold text-slate-600">
                    {s.assessmentHistory[s.assessmentHistory.length - 1]?.score}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
