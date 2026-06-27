import React, { useState } from "react";
import { Sparkles, KeyRound, Mail, User, BookOpen, AlertCircle, CheckCircle } from "lucide-react";

interface LoginPageProps {
  onLoginSuccess: () => void;
  onGoBack: () => void;
}

export default function LoginPage({ onLoginSuccess, onGoBack }: LoginPageProps) {
  const [activeTab, setActiveTab] = useState<"signin" | "signup">("signin");
  
  // Sign In State
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [signinError, setSigninError] = useState("");

  // Sign Up State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subjects, setSubjects] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [signupSuccess, setSignupSuccess] = useState(false);
  const [signupError, setSignupError] = useState("");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setSigninError("");
    
    // Strict mock credential check as specified in Playbook
    if (username.trim() === "user" && password === "user") {
      onLoginSuccess();
    } else {
      setSigninError("Invalid username or password.");
    }
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError("");
    setSignupSuccess(false);

    if (!fullName || !email || !subjects || !signupPassword || !confirmPassword) {
      setSignupError("Please fill in all requested fields.");
      return;
    }

    if (signupPassword !== confirmPassword) {
      setSignupError("Passwords do not match.");
      return;
    }

    // For demo, show success state, clear form, switch to sign in
    setSignupSuccess(true);
    setFullName("");
    setEmail("");
    setSubjects("");
    setSignupPassword("");
    setConfirmPassword("");
    
    setTimeout(() => {
      setActiveTab("signin");
      setSignupSuccess(false);
    }, 2500);
  };

  return (
    <div id="login-page" className="min-h-screen bg-gradient-to-tr from-slate-100 via-indigo-50/30 to-teal-50/20 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="absolute top-6 left-6">
        <button 
          onClick={onGoBack}
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors flex items-center space-x-1"
        >
          <span>← Back to Home</span>
        </button>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-150">
          <Sparkles className="h-6 w-6 text-teal-300" />
        </div>
        <h2 className="mt-4 font-display text-3xl font-extrabold text-slate-900 tracking-tight">
          TutorBridge
        </h2>
        <p className="mt-1.5 text-sm text-slate-500 font-medium">
          Bridging Education and AI
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl border border-slate-100 sm:rounded-2xl sm:px-10">
          
          {/* Custom Tabs */}
          <div className="flex border-b border-slate-200 mb-6">
            <button
              id="tab-signin"
              onClick={() => { setActiveTab("signin"); setSigninError(""); }}
              className={`w-1/2 pb-3 text-center text-sm font-semibold transition-all border-b-2 ${
                activeTab === "signin"
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              }`}
            >
              Sign In
            </button>
            <button
              id="tab-signup"
              onClick={() => { setActiveTab("signup"); setSignupError(""); }}
              className={`w-1/2 pb-3 text-center text-sm font-semibold transition-all border-b-2 ${
                activeTab === "signup"
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              }`}
            >
              Sign Up
            </button>
          </div>

          {signupSuccess && (
            <div id="signup-success-alert" className="mb-4 flex items-center space-x-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800 border border-emerald-200">
              <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
              <span className="font-medium">Account created successfully! Switching to sign-in tab.</span>
            </div>
          )}

          {activeTab === "signin" ? (
            <form id="signin-form" onSubmit={handleSignIn} className="space-y-6">
              {signinError && (
                <div id="signin-error" className="flex items-center space-x-2 rounded-lg bg-rose-50 p-3 text-xs text-rose-800 border border-rose-200">
                  <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" />
                  <span className="font-medium">{signinError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Username
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    id="signin-username"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 hover:bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    placeholder="Enter 'user'"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Password
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <KeyRound className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    id="signin-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 hover:bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    placeholder="Enter 'user'"
                  />
                </div>
              </div>

              <button
                id="submit-signin"
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
              >
                Sign In
              </button>

              <div className="text-center mt-4">
                <div className="inline-block rounded-md bg-amber-50 px-3 py-1.5 border border-amber-200">
                  <p className="text-[11px] text-amber-800 font-medium leading-relaxed">
                    <strong>Demo Sandbox Account:</strong>
                    <br />
                    Username: <code className="bg-white px-1 py-0.5 rounded border text-indigo-700 font-bold font-mono">user</code> · Password: <code className="bg-white px-1 py-0.5 rounded border text-indigo-700 font-bold font-mono">user</code>
                  </p>
                </div>
              </div>
            </form>
          ) : (
            <form id="signup-form" onSubmit={handleSignUp} className="space-y-4">
              {signupError && (
                <div id="signup-error" className="flex items-center space-x-2 rounded-lg bg-rose-50 p-3 text-xs text-rose-800 border border-rose-200">
                  <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" />
                  <span className="font-medium">{signupError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Full Name
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    id="signup-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    placeholder="Ananya Rao"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email address
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    id="signup-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    placeholder="ananya@tutorbridge.app"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Subjects Taught
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <BookOpen className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    id="signup-subjects"
                    type="text"
                    value={subjects}
                    onChange={(e) => setSubjects(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    placeholder="Mathematics, Physics, Chemistry"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Password
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <KeyRound className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    id="signup-password"
                    type="password"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Confirm Password
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <KeyRound className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    id="signup-confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                id="submit-signup"
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
              >
                Create Account
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
