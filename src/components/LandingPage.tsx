import React from "react";
import { 
  ArrowRight, 
  Sparkles, 
  TrendingUp, 
  AlertCircle, 
  Users, 
  Calendar, 
  FileText, 
  ChevronRight,
  Shield,
  Clock
} from "lucide-react";

interface LandingPageProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

export default function LandingPage({ onGetStarted, onSignIn }: LandingPageProps) {
  return (
    <div id="landing-page" className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-indigo-500 selection:text-white">
      {/* Navigation */}
      <header id="landing-header" className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
              <Sparkles className="h-5 w-5 text-teal-300" />
            </div>
            <div>
              <span className="font-display text-xl font-bold tracking-tight text-slate-900">TutorBridge</span>
              <p className="text-[10px] tracking-wider text-indigo-600 uppercase font-semibold">Edu & AI</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a>
            <a href="mailto:info@tutorbridge.app" className="hover:text-indigo-600 transition-colors">Contact</a>
          </nav>

          <div className="flex items-center space-x-4">
            <button 
              id="nav-signin-btn"
              onClick={onSignIn} 
              className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
            >
              Sign In
            </button>
            <button 
              id="nav-getstarted-btn"
              onClick={onGetStarted} 
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-md hover:bg-indigo-700 hover:shadow-indigo-200 transition-all flex items-center space-x-1"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.100),white)] opacity-70" />
        <div className="mx-auto max-w-7xl px-6 lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 rounded-full border border-indigo-200 bg-indigo-50/70 px-4 py-1.5 text-xs font-semibold text-indigo-700">
              <Sparkles className="h-3 w-3 text-indigo-600" />
              <span>Stateless Live VC Demo</span>
            </div>
            
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-[1.1]">
              Start Teaching <br />
              <span className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-teal-500 bg-clip-text text-transparent">
                Smarter, Not Harder
              </span>
            </h1>
            
            <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
              TutorBridge is the AI-powered operating system for private tutors — manage student rosters, analyze performance trends, generate personalized test materials, and keep parents informed, all in one place.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button 
                id="hero-getstarted-btn"
                onClick={onGetStarted}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 rounded-xl bg-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-150 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Get Started Now</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button 
                id="hero-signin-btn"
                onClick={onSignIn}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 rounded-xl border border-slate-300 bg-white px-8 py-4 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-all"
              >
                <span>Live Demo Sandbox</span>
              </button>
            </div>

            <div className="pt-4 flex items-center justify-center lg:justify-start space-x-6 text-xs text-slate-500 font-medium">
              <div className="flex items-center space-x-1.5">
                <Shield className="h-4 w-4 text-emerald-500" />
                <span>Zero Database Required</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Clock className="h-4 w-4 text-indigo-500" />
                <span>Instant Demo Access</span>
              </div>
            </div>
          </div>

          {/* Interactive Bento Dashboard Teaser on Right */}
          <div className="lg:col-span-6 mt-16 lg:mt-0 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-400 to-indigo-500 rounded-3xl blur-2xl opacity-15" />
            <div className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <span className="font-mono text-[10px] text-slate-400">tutorbridge.app/dashboard</span>
              </div>

              {/* Mock Dashboard Layout */}
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-indigo-50/50 rounded-xl p-3 border border-indigo-100">
                  <div className="flex items-center space-x-3">
                    <div className="h-8 w-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
                      AR
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-900">Ananya Rao</h4>
                      <p className="text-[10px] text-indigo-600 font-medium">BrightMinds Tutoring</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700 border border-emerald-100">
                    Active Plan
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg border border-slate-100 bg-slate-50/50 p-2.5">
                    <span className="text-[10px] text-slate-500 block">Total Students</span>
                    <span className="text-lg font-bold text-slate-900 font-display">6</span>
                  </div>
                  <div className="rounded-lg border border-slate-100 bg-slate-50/50 p-2.5">
                    <span className="text-[10px] text-slate-500 block">Attendance</span>
                    <span className="text-lg font-bold text-emerald-600 font-display">88%</span>
                  </div>
                  <div className="rounded-lg border border-slate-100 bg-slate-50/50 p-2.5">
                    <span className="text-[10px] text-slate-500 block">At Risk</span>
                    <span className="text-lg font-bold text-rose-500 font-display">1</span>
                  </div>
                </div>

                <div className="space-y-2 border-t border-slate-100 pt-3">
                  <h5 className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">AI Insights Dashboard</h5>
                  
                  <div className="flex items-start space-x-2 rounded-lg bg-red-50 p-2 text-xs text-rose-800 border border-rose-100/50">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <div>
                      <p className="font-semibold">Diya Patel at Risk</p>
                      <p className="text-[10px] text-rose-600 font-medium">Scores & attendance declining. Recommend parent follow-up.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2 rounded-lg bg-emerald-50 p-2 text-xs text-emerald-800 border border-emerald-100/50">
                    <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <div>
                      <p className="font-semibold">Ishita Nair Turnaround</p>
                      <p className="text-[10px] text-emerald-600 font-medium">95% attendance + Midterm improved to 80/100.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Feature Grid Section */}
      <section id="features" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Engineered for Coaching Educators
            </h2>
            <p className="text-slate-600">
              Private tutoring shouldn't mean drowning in administrative spreadsheets. Automate scheduling, diagnostics, and reports in seconds.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            
            {/* Feature 1 */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-8 hover:bg-slate-50 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-6">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">Student Performance Tracking</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Monitor examination marks and performance trends over time. Instantly visualize who is excelling, who is stable, and who requires intervention.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-8 hover:bg-slate-50 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-600 mb-6">
                <AlertCircle className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">Automated Weakness Analysis</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Log diagnostic tests and let the integrated system flag specific conceptual gaps like circle theorems, quadratics, or trigonometry ratios.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-2xl border border-slate-200 bg-indigo-50/30 p-8 hover:bg-indigo-50/50 transition-colors relative">
              <span className="absolute top-4 right-4 inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-800">
                Premium
              </span>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white mb-6">
                <Sparkles className="h-6 w-6 text-teal-300" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">Personalized Worksheet Generation</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Generate highly customized worksheets and practice assignments tailored directly to the specific student's registered curriculum vulnerabilities.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-8 hover:bg-slate-50 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-6">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">Attendance Management</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Track scheduling, lesson attendance, and homework completion rate seamlessly with robust, color-coded diagnostic parameters.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="rounded-2xl border border-slate-200 bg-teal-50/30 p-8 hover:bg-teal-50/50 transition-colors relative">
              <span className="absolute top-4 right-4 inline-flex items-center rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                Premium
              </span>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600 text-white mb-6">
                <FileText className="h-6 w-6 text-indigo-200" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">AI Parent Progress Reports</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Generate expert, fully articulated PDF-ready academic parent reports detailing scores, feedback comments, and specific domestic action guidelines in seconds.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-8 hover:bg-slate-50 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-600 mb-6">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">Roster Analytics Core</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Review automated aggregated dashboards detailing general syllabus completion metrics, performance histories, and class-level weaknesses.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section id="pricing" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              Simple, High-Yield Plans
            </h2>
            <p className="text-slate-600">
              No contracts. Choose from flexible timeline licenses created to fit school terms.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3 max-w-4xl mx-auto">
            {/* 30-Day */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h4 className="font-bold text-slate-900">30-Day Plan</h4>
              <p className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">₹2,999</p>
              <p className="text-xs text-slate-500">Includes up to 5 pause days. Ideal for individual tutors with compact student rosters.</p>
            </div>

            {/* 90-Day */}
            <div className="rounded-xl border-2 border-indigo-500 bg-white p-6 shadow-md relative space-y-4">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                Most Popular
              </span>
              <h4 className="font-bold text-slate-900">90-Day Plan</h4>
              <p className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
                ₹7,287 <span className="text-xs text-slate-400 font-normal line-through">₹8,097</span>
              </p>
              <p className="text-xs text-slate-500">Includes up to 20 pause days. Ideal for bridging complete school and examination terms.</p>
            </div>

            {/* 180-Day */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h4 className="font-bold text-slate-900">180-Day Plan</h4>
              <p className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
                ₹12,596 <span className="text-xs text-slate-400 font-normal line-through">₹17,994</span>
              </p>
              <p className="text-xs text-slate-500">Includes up to 45 pause days. Best value for coaching agencies and long-term specialists.</p>
            </div>
          </div>

          <div className="text-center mt-8">
            <button 
              id="landing-see-pricing-btn"
              onClick={onSignIn}
              className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold flex items-center justify-center mx-auto space-x-1"
            >
              <span>See full feature list & select a license</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="landing-footer" className="border-t border-slate-200 bg-slate-900 text-slate-400 py-12">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
              <Sparkles className="h-4 w-4 text-teal-300" />
            </div>
            <div>
              <span className="font-display font-bold text-white">TutorBridge</span>
              <p className="text-[10px] text-slate-500">Bridging Education and AI</p>
            </div>
          </div>
          
          <div className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} TutorBridge. Built for VC Demo Showcase. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
