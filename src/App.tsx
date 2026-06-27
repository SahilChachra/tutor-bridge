import React, { useState } from "react";
import { Student, Tutor } from "./types";
import { INITIAL_TUTOR, INITIAL_STUDENTS } from "./seedData";
import LandingPage from "./components/LandingPage";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";
import Students from "./components/Students";
import Analytics from "./components/Analytics";
import AITeachingTools from "./components/AITeachingTools";
import ParentReports from "./components/ParentReports";
import AIMentor from "./components/AIMentor";
import Pricing from "./components/Pricing";

import { 
  Sparkles, 
  LayoutDashboard, 
  Users, 
  BarChart4, 
  Cpu, 
  FileText, 
  BrainCircuit, 
  CreditCard, 
  LogOut,
  ChevronRight,
  Menu,
  X
} from "lucide-react";

type ViewType = "landing" | "login" | "dashboard" | "students" | "analytics" | "ai-teaching-tools" | "parent-reports" | "ai-mentor" | "pricing";

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>("landing");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [tutor, setTutor] = useState<Tutor>(INITIAL_TUTOR);
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  
  // Drill-down states
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  
  // Pre-load parameters for cross-linking (e.g. from Student Profile -> Worksheet)
  const [preloadedStudentId, setPreloadedStudentId] = useState<string | null>(null);
  const [preloadedTab, setPreloadedTab] = useState<string | null>(null);

  // Mobile sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setActiveView("dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveView("landing");
    setSelectedStudentId(null);
  };

  // Callback to append notes dynamically to a student's observation list in-session
  const handleUpdateObservation = (studentId: string, newObservation: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return { ...s, teacherObservation: newObservation };
      }
      return s;
    }));
  };

  // Callback to persist regenerated AI insights in-session
  const handleUpdateAiInsight = (studentId: string, newInsight: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return { ...s, aiInsight: newInsight };
      }
      return s;
    }));
  };

  // Drill down from list directly to student profile
  const handleNavigateToStudent = (studentId: string) => {
    setSelectedStudentId(studentId);
    setActiveView("students");
  };

  // Pre-load actions to jump directly to specific tools pre-loaded with student parameters
  const handlePreloadAction = (studentId: string, targetView: string, targetTab?: string) => {
    setPreloadedStudentId(studentId);
    if (targetTab) {
      setPreloadedTab(targetTab);
    }
    setActiveView(targetView as ViewType);
  };

  const clearPreloads = () => {
    setPreloadedStudentId(null);
    setPreloadedTab(null);
  };

  if (!isLoggedIn) {
    if (activeView === "login") {
      return (
        <LoginPage 
          onLoginSuccess={handleLoginSuccess} 
          onGoBack={() => setActiveView("landing")} 
        />
      );
    }
    return (
      <LandingPage 
        onGetStarted={() => setActiveView("login")} 
        onSignIn={() => setActiveView("login")} 
      />
    );
  }

  // Sidebar navigation array
  const navigationItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "students", label: "Students Roster", icon: Users },
    { id: "analytics", label: "Analytics Core", icon: BarChart4 },
    { id: "ai-teaching-tools", label: "AI Teaching Tools", icon: Cpu, badge: "AI" },
    { id: "parent-reports", label: "Parent Reports", icon: FileText, premium: true },
    { id: "ai-mentor", label: "AI Mentor Chat", icon: BrainCircuit },
    { id: "pricing", label: "Licensing Plans", icon: CreditCard }
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* MOBILE HEADER BAR */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between z-40">
        <div className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow">
            <Sparkles className="h-4.5 w-4.5 text-teal-300" />
          </div>
          <span className="font-display font-extrabold text-slate-900 tracking-tight text-sm">TutorBridge</span>
        </div>
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 focus:outline-none"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* LEFT SIDEBAR (Desktop and Mobile drawer overlay) */}
      <aside 
        id="app-sidebar"
        className={`fixed inset-y-0 left-0 w-64 border-r border-slate-200 bg-white flex flex-col justify-between z-50 transform lg:translate-x-0 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:static"
        }`}
      >
        <div className="flex flex-col flex-1 min-h-0">
          
          {/* Logo segment */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-slate-150 shrink-0">
            <div className="flex items-center space-x-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-150">
                <Sparkles className="h-4.5 w-4.5 text-teal-300" />
              </div>
              <div>
                <span className="font-display text-base font-bold tracking-tight text-slate-900">TutorBridge</span>
                <p className="text-[9px] tracking-wider text-indigo-600 uppercase font-bold">Workspace</p>
              </div>
            </div>
            <button 
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 rounded-lg hover:bg-slate-100 text-slate-500"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Navigation Items list */}
          <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            {navigationItems.map(item => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  id={`nav-link-${item.id}`}
                  key={item.id}
                  onClick={() => {
                    setActiveView(item.id as ViewType);
                    setSelectedStudentId(null); // Reset detail level
                    setSidebarOpen(false); // Close mobile drawer
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold tracking-tight transition-all border ${
                    isActive
                      ? "bg-indigo-50 border-indigo-100 text-indigo-700 shadow-sm"
                      : "border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className={`h-4.5 w-4.5 ${isActive ? "text-indigo-600" : "text-slate-400"}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="rounded bg-indigo-100 px-1.5 py-0.25 text-[8px] font-bold text-indigo-700 uppercase">
                      {item.badge}
                    </span>
                  )}
                  {item.premium && (
                    <span className="rounded bg-teal-50 px-1.5 py-0.25 text-[8px] font-bold text-teal-700 uppercase border border-teal-200">
                      Prem
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User segment (at bottom of sidebar) */}
        <div className="p-4 border-t border-slate-150 bg-slate-50/50 shrink-0">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 font-display font-extrabold text-sm text-white">
                {tutor.avatarInitials}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate leading-tight">{tutor.name}</p>
                <p className="text-[10px] text-slate-400 truncate mt-0.5">Grade 8–10 Coach</p>
              </div>
            </div>
            <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[8px] font-bold text-indigo-700 uppercase border border-indigo-200 shrink-0">
              {tutor.currentPlan.split(" ")[0]}
            </span>
          </div>
          
          <button
            id="sidebar-logout-btn"
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-1.5 px-3 py-2 border border-slate-200 hover:border-rose-200 rounded-lg text-xs font-bold text-slate-600 hover:text-rose-600 hover:bg-rose-50/20 transition-all cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out Profile</span>
          </button>
        </div>
      </aside>

      {/* RIGHT WORKSPACE PANELS */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* TOP BAR */}
        <header id="app-topbar" className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 shrink-0 z-30 lg:mt-0 mt-14">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500">
            <span className="text-slate-400 uppercase tracking-wider text-[10px]">Tutor Workspace</span>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
            <span className="text-indigo-600 font-bold capitalize">
              {activeView === "students" && selectedStudentId ? "Student Dossier" : activeView.replace("-", " ")}
            </span>
          </div>

          <div className="hidden sm:flex items-center space-x-4">
            <div className="text-right">
              <p className="text-xs font-bold text-slate-900">{tutor.title}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">{tutor.location}</p>
            </div>
          </div>
        </header>

        {/* MAIN DISPLAY CANVAS (Scrollable viewport) */}
        <main className="flex-1 overflow-y-auto p-6 relative">
          <div className="max-w-7xl mx-auto pb-10">
            
            {/* View switching logic */}
            {activeView === "dashboard" && (
              <Dashboard 
                students={students} 
                onNavigateToStudent={handleNavigateToStudent} 
                onNavigateToView={(v) => setActiveView(v as ViewType)}
              />
            )}

            {activeView === "students" && (
              <Students 
                students={students} 
                onUpdateObservation={handleUpdateObservation}
                onUpdateAiInsight={handleUpdateAiInsight}
                selectedStudentId={selectedStudentId}
                onSelectStudent={setSelectedStudentId}
                onPreloadAction={handlePreloadAction}
              />
            )}

            {activeView === "analytics" && (
              <Analytics students={students} />
            )}

            {activeView === "ai-teaching-tools" && (
              <AITeachingTools 
                students={students}
                preloadedStudentId={preloadedStudentId}
                preloadedTab={preloadedTab}
                onClearPreload={clearPreloads}
              />
            )}

            {activeView === "parent-reports" && (
              <ParentReports 
                students={students}
                preloadedStudentId={preloadedStudentId}
                onClearPreload={clearPreloads}
              />
            )}

            {activeView === "ai-mentor" && (
              <AIMentor students={students} />
            )}

            {activeView === "pricing" && (
              <Pricing currentPlan={tutor.currentPlan} />
            )}

          </div>
        </main>
      </div>

    </div>
  );
}
