import React, { useState } from "react";
import { Sparkles, Check, HelpCircle, CheckCircle } from "lucide-react";

interface PricingProps {
  currentPlan: string;
}

export default function Pricing({ currentPlan }: PricingProps) {
  const [selectedPlanMessage, setSelectedPlanMessage] = useState("");

  const handleSelectPlan = (planName: string) => {
    setSelectedPlanMessage(`Successfully registered your request for the ${planName}! (Sandbox simulation: License code issued for your active workspace profile).`);
    setTimeout(() => {
      setSelectedPlanMessage("");
    }, 4500);
  };

  const plans = [
    {
      name: "30-Day Plan",
      price: "₹2,999",
      savings: null,
      description: "Includes up to 5 license pause days. Crafted specifically for individual tutors or single examination coaching sprints.",
      features: [
        "Manage up to 10 Student Profiles",
        "AI Diagnostic Gaps Analyzer",
        "Automatic Homework & Attendance Logs",
        "Lesson Plan Generator",
        "Remedial Practice Worksheet Generator",
        "24/7 AI Mentor Chatbot Advising"
      ],
      ctaLabel: "Choose 30-Day License"
    },
    {
      name: "90-Day Plan",
      price: "₹7,287",
      originalPrice: "₹8,097",
      savings: "Save 10%",
      popular: true,
      description: "Includes up to 20 license pause days. Ideal to cover standard full school terms and diagnostic tracking.",
      features: [
        "Manage up to 25 Student Profiles",
        "AI Diagnostic Gaps Analyzer",
        "Automatic Homework & Attendance Logs",
        "Lesson Plan & Assessment Quizzes",
        "Remedial Practice Worksheet Generator",
        "AI Parent Progress Reports (PDF)",
        "24/7 AI Mentor Chatbot Advising",
        "Report Card Comments Synthesizer"
      ],
      ctaLabel: "Choose 90-Day License"
    },
    {
      name: "180-Day Plan",
      price: "₹12,596",
      originalPrice: "₹17,994",
      savings: "Save 30%",
      description: "Includes up to 45 license pause days. Premium tier engineered for dedicated agencies and long-term academic cycles.",
      features: [
        "Manage Unlimited Student Profiles",
        "AI Diagnostic Gaps Analyzer",
        "Automatic Homework & Attendance Logs",
        "Lesson Plan & Assessment Quizzes",
        "Remedial Practice Worksheet Generator",
        "AI Parent Progress Reports (PDF)",
        "24/7 AI Mentor Chatbot Advising",
        "Report Card Comments Synthesizer",
        "Presentation Slide Outlines [Premium]",
        "Priority Customer Support Queue"
      ],
      ctaLabel: "Upgrade Plan"
    }
  ];

  return (
    <div id="pricing-view" className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Licensing Plan Selector
        </h1>
        <p className="text-sm text-slate-500">
          Compare our high-yield coaching licensing. Pause your license during school vacations and breaks!
        </p>
      </div>

      {selectedPlanMessage && (
        <div id="pricing-alert" className="flex items-start space-x-2 rounded-lg bg-emerald-50 p-4 text-xs text-emerald-800 border border-emerald-200">
          <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
          <span className="font-semibold">{selectedPlanMessage}</span>
        </div>
      )}

      {/* Grid structure */}
      <div className="grid gap-6 sm:grid-cols-3">
        {plans.map((p, idx) => {
          const isCurrentPlan = currentPlan === p.name;
          return (
            <div
              id={`pricing-card-${p.name.replace(/\s+/g, "-").toLowerCase()}`}
              key={idx}
              className={`rounded-xl border bg-white p-6 shadow-sm flex flex-col justify-between relative space-y-6 ${
                p.popular 
                  ? "border-2 border-indigo-500 shadow-md transform scale-[1.01]" 
                  : "border-slate-200"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-500 px-3 py-1 text-[9px] font-bold text-white uppercase tracking-wider">
                  Most Popular
                </span>
              )}

              {isCurrentPlan && (
                <span className="absolute top-4 right-4 rounded bg-indigo-50 border border-indigo-150 px-2 py-0.5 text-[9px] font-bold text-indigo-700 uppercase tracking-wider">
                  Current Plan
                </span>
              )}

              <div className="space-y-3">
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-slate-900 text-base">{p.name}</h4>
                  <p className="text-xs text-slate-400 font-medium">{p.savings ? `${p.savings} discount included` : "Standard pricing"}</p>
                </div>

                <div className="flex items-baseline space-x-1.5">
                  <span className="text-3xl font-extrabold tracking-tight text-slate-950 font-display">{p.price}</span>
                  {p.originalPrice && (
                    <span className="text-xs text-slate-400 line-through font-mono">{p.originalPrice}</span>
                  )}
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                  {p.description}
                </p>

                <div className="border-t border-slate-100 pt-4">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2">License Inclusions</span>
                  <ul className="space-y-2">
                    {p.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-2 text-xs text-slate-600 font-semibold">
                        <Check className="h-3.5 w-3.5 text-indigo-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                id={`choose-plan-btn-${idx}`}
                onClick={() => handleSelectPlan(p.name)}
                disabled={isCurrentPlan}
                className={`w-full py-2.5 px-4 rounded-lg shadow-sm text-xs font-bold transition-all text-center border cursor-pointer ${
                  isCurrentPlan
                    ? "bg-slate-100 border-slate-100 text-slate-400 cursor-not-allowed"
                    : p.popular
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600"
                      : "bg-white hover:bg-slate-50 text-slate-700 border-slate-250"
                }`}
              >
                {isCurrentPlan ? "Active Subscribed Plan" : p.ctaLabel}
              </button>
            </div>
          );
        })}
      </div>

      <div className="bg-indigo-50/50 rounded-xl p-5 border border-indigo-100 text-xs text-slate-600 leading-relaxed">
        <h5 className="font-bold text-indigo-950 flex items-center space-x-1 mb-1">
          <Sparkles className="h-4 w-4 text-indigo-600 shrink-0" />
          <span>Understanding "License Pause Days"</span>
        </h5>
        We understand that private coaches do not teach when schools are on break or holidays. TutorBridge is the only platform that allows you to pause your subscription up to your allotted days in a click, giving you total command over your budgeting cycle!
      </div>
    </div>
  );
}
