import React, { useState, useEffect } from "react";
import { Student } from "../types";
import { Sparkles, FileText, Download, Copy, Check, Loader2, AlertCircle, HelpCircle } from "lucide-react";

interface ParentReportsProps {
  students: Student[];
  preloadedStudentId: string | null;
  onClearPreload: () => void;
}

export default function ParentReports({ students, preloadedStudentId, onClearPreload }: ParentReportsProps) {
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (preloadedStudentId) {
      setSelectedStudentId(preloadedStudentId);
    }
    onClearPreload();
  }, [preloadedStudentId]);

  const handleGenerateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) return;

    setIsLoading(true);
    setError("");
    setOutput("");

    const studentObj = students.find(s => s.id === selectedStudentId);
    if (!studentObj) return;

    try {
      const response = await fetch("/api/generate-parent-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: studentObj.name,
          grade: studentObj.grade,
          attendance: `${studentObj.attendance}%`,
          homework: `${studentObj.homework}%`,
          scores: studentObj.assessmentHistory.map(a => `${a.testName}: ${a.score}/100`).join(", "),
          strengths: studentObj.strengths.join(", "),
          weaknesses: studentObj.weaknesses.join(", "),
          teacherObservation: studentObj.teacherObservation,
          trend: studentObj.trend,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setOutput(data.result);
      } else {
        throw new Error("Unable to generate parent report. Please check your network or try again.");
      }
    } catch (err: any) {
      setError(err.message || "Failed to contact academic intelligence endpoint.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="parent-reports-view" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 flex items-center space-x-2">
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-700 uppercase">Premium</span>
            <span>AI Parent Progress Reports</span>
          </h1>
          <p className="text-sm text-slate-500">
            Generate printable, comprehensive, and highly motivating academic progress sheets for guardians in seconds.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT PANEL: Student Selector (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block border-b border-slate-100 pb-2">
              Select Roster Profile
            </span>

            <form onSubmit={handleGenerateReport} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Target Student Profile</label>
                <select
                  id="report-student-select"
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold text-slate-700"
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

              <button
                id="generate-parent-report-btn"
                type="submit"
                disabled={isLoading || !selectedStudentId}
                className="w-full py-3 px-4 rounded-lg shadow-md text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Structuring Document...</span>
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4" />
                    <span>Generate Progress Report</span>
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-xs text-slate-500 leading-relaxed">
            <h5 className="font-bold text-slate-700 mb-1">💡 Pro-tip for Tutors</h5>
            These reports are completely grounded in the selected student's actual midterm performance metrics and recorded vulnerabilities. For example, generating Diya Patel's report dynamically outlines her attendance drop and risk remediation, while generating Ishita Nair's report celebrates her recent mathematical turnaround!
          </div>
        </div>

        {/* RIGHT AREA: Visual Document Render (8 cols) */}
        <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between min-h-[550px]">
          
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4 shrink-0">
            <span className="font-display font-bold text-slate-900 uppercase text-xs tracking-wider">Document Preview Canvas</span>
            {output && (
              <div className="flex items-center space-x-2">
                <button
                  id="print-report-btn"
                  onClick={handlePrint}
                  className="text-xs font-semibold text-slate-600 hover:text-indigo-600 inline-flex items-center space-x-1 border rounded px-2.5 py-1.5 bg-slate-50 hover:bg-white cursor-pointer transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download / Print</span>
                </button>
                <button
                  id="copy-report-btn"
                  onClick={handleCopy}
                  className="text-xs font-semibold text-slate-600 hover:text-indigo-600 inline-flex items-center space-x-1 border rounded px-2.5 py-1.5 bg-slate-50 hover:bg-white cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Report</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto max-h-[600px] pr-2 text-xs leading-relaxed print-parent-report">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-full py-24 text-slate-400 space-y-4">
                <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
                <div className="text-center space-y-1 max-w-sm">
                  <p className="font-bold text-slate-700">Synthesizing Parent Progress Dashboard...</p>
                  <p className="text-[10px] text-slate-400">Gemini is compiling student attendance averages, exam performance bands, and recommended domestic strategies.</p>
                </div>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-10 space-y-2">
                <AlertCircle className="h-8 w-8 text-rose-500" />
                <h5 className="font-bold text-slate-800">API Pipeline Failure</h5>
                <p className="text-[11px] text-slate-500 max-w-xs">{error}</p>
              </div>
            ) : output ? (
              /* Printable Report Document Card */
              <div id="parent-report-text" className="bg-slate-50/50 rounded-xl p-6 border border-slate-100 whitespace-pre-line text-slate-800 font-medium leading-relaxed prose prose-slate">
                {output}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 py-24 text-center space-y-3">
                <div className="h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="max-w-xs">
                  <p className="font-bold text-slate-600">No report generated yet</p>
                  <p className="text-[10px]">Select a student profile on the left and tap "Generate Progress Report" to initiate the Gemini generator.</p>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 pt-3 mt-4 text-[10px] text-slate-400 shrink-0">
            *This generated sheet is designed to be fully copyable and printed. It is formatted to look highly structured and professional on paper.
          </div>

        </div>
      </div>
    </div>
  );
}
