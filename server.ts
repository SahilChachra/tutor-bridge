import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API Client
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey) {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini API Client initialized successfully.");
  } catch (err) {
    console.error("Failed to initialize Gemini API Client:", err);
  }
} else {
  console.warn("Warning: GEMINI_API_KEY environment variable is missing. AI features will fallback to high-quality mock responses.");
}

// Roster Context for grounding prompts
const ROSTER_CONTEXT = `
Logged-in Tutor: Ananya Rao
Title: Private Tutor & Founder, BrightMinds Tutoring
Location: Bengaluru, India
Subjects: Mathematics, Physics, Chemistry (Grades 8–10)
Experience: 7 years

Roster of 6 students:
1. Aarav Mehta (Grade 9, Math & Physics, Attendance: 92%, Homework: 88%, Trend: Improving, Scores: 68 -> 78 -> 84, Strengths: Algebra, Weaknesses: Geometry circle theorems, Trigonometry basics)
2. Diya Patel (Grade 10, Math, Physics & Chemistry, Attendance: 71% (declining), Homework: 54%, Trend: At Risk, Scores: 62 -> 58 -> 51, Strengths: Organic Chem, Weaknesses: Quadratic equations, Physics numericals)
3. Rohan Gupta (Grade 8, Math & Science, Attendance: 98%, Homework: 100%, Trend: Excellent, Scores: 91 -> 94 -> 96, Strengths: Algebra, Number Theory, Weaknesses: Careless calculation errors)
4. Sara Khan (Grade 9, Math & Physics, Attendance: 84% (irregular), Homework: 70%, Trend: Inconsistent, Scores: 55 -> 72 -> 60, Strengths: Physics mechanics, Weaknesses: Foundational arithmetic, ratios & proportion)
5. Vihaan Reddy (Grade 10, Math & Chemistry, Attendance: 89%, Homework: 82%, Trend: Steady, Scores: 64 -> 67 -> 73, Strengths: Chemistry, Weaknesses: Trigonometry, Mensuration)
6. Ishita Nair (Grade 8, Math & Science, Attendance: 95%, Homework: 92%, Trend: Rapid Improvement, Scores: 48 -> 65 -> 80, Strengths: Fractions & decimals, Weaknesses: Word problems interpretation)
`;

// Helper: safe model request or fallback
async function generateText(prompt: string, systemInstruction: string): Promise<string> {
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });
      return response.text || "No response text generated.";
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      return `[Gemini API Error - falling back to simulation]:\n\n${getMockResponse(prompt, systemInstruction)}`;
    }
  } else {
    // Return high-quality, relevant mock text
    return getMockResponse(prompt, systemInstruction);
  }
}

// 1. HEALTH CHECK
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", aiEnabled: !!ai });
});

// 2. CHAT MENTOR ENDPOINT
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;
  const systemInstruction = `You are "AI Mentor", an elite pedagogical strategist and advisor for private tutors, specifically guiding Ananya Rao.
${ROSTER_CONTEXT}
Guidelines:
- Provide highly practical, supportive, and detailed guidance.
- Refer to students by name when the tutor's message mentions or relates to them.
- Format responses beautifully in Markdown with clear headers, bullets, and bold highlights.
- Keep recommendations realistic for a 1-on-1 tutoring context.`;

  // Format the chat history into a cohesive prompt
  const formattedHistory = (history || [])
    .map((h: { sender: string; text: string }) => `${h.sender === "user" ? "Tutor" : "AI Mentor"}: ${h.text}`)
    .join("\n");
  const fullPrompt = `${formattedHistory}\nTutor: ${message}\nAI Mentor:`;

  try {
    const text = await generateText(fullPrompt, systemInstruction);
    res.json({ response: text });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 3. AI TEACHING TOOLS ENDPOINT
app.post("/api/generate-tool", async (req, res) => {
  const { toolType, studentName, topic, grade, subject, duration, difficulty, questionCount, questionType } = req.body;

  let prompt = "";
  let systemInstruction = "You are an elite academic curriculum designer and worksheet creator.";

  if (toolType === "lesson_plan") {
    systemInstruction = "You are a master lesson planner who designs engaging, interactive, and structured 1-on-1 and group lesson plans.";
    prompt = `Create a detailed, beautifully structured lesson plan for:
- Subject: ${subject || "Mathematics"}
- Grade: ${grade || "Grade 9"}
- Topic: ${topic || "Linear Equations"}
- Duration: ${duration || "60 minutes"}

The lesson plan must include:
1. **Objectives**: Clear, measurable learning goals.
2. **Warm-Up (5-10 mins)**: A hook/interactive starter to trigger interest.
3. **Core Concept Delivery (15-20 mins)**: Clear, bite-sized explanation strategies and analogies.
4. **Guided Practice (15 mins)**: 3 scaffolded examples to work through together.
5. **Independent Practice / Challenge (10 mins)**: Exercises for the student to solve.
6. **Wrap-up & Assessment (5 mins)**: Ticket out of the door or quick summary question.
7. **Homework Assignment**: 3 homework questions (easy, medium, challenge).
Format perfectly in Markdown.`;
  } else if (toolType === "worksheet") {
    systemInstruction = `You are a personalized worksheet specialist. You specialize in remediation worksheets addressing a student's specific topics of weakness.
${ROSTER_CONTEXT}`;
    prompt = `Create a custom remedial worksheet targeting the weaknesses of student **${studentName || "Aarav Mehta"}**.
- Topic: ${topic || "Geometry Circle Theorems"}
- Difficulty Level: ${difficulty || "Medium"}
- Question Count: ${questionCount || "5 questions"}

Use the student's background to make questions highly engaging. Structure it into:
- **Conceptual Recap**: 2-3 sentence refresher on the core formula/theorem.
- **Scaffolded Practice**: Gradually increasing in complexity.
- **Detailed Step-by-Step Answer Key** at the very bottom.
Format perfectly in Markdown.`;
  } else if (toolType === "quiz") {
    systemInstruction = "You are an assessment expert who designs high-quality diagnostic and formative quizzes.";
    prompt = `Create a quiz on:
- Subject: ${subject || "Mathematics"}
- Topic: ${topic || "Trigonometric Ratios"}
- Number of Questions: ${questionCount || "5"}
- Question Type: ${questionType || "Mixed (MCQ & Short Answer)"}
- Grade Level: ${grade || "Grade 10"}

Provide the questions first, clearly separated. At the very bottom, append a complete **Answer Key** with quick analytical remarks (common misconceptions for incorrect choices if MCQ).
Format perfectly in Markdown.`;
  } else if (toolType === "assignment") {
    systemInstruction = "You are an academic homework curator who believes in high-yield, low-stress assignments.";
    prompt = `Design an assignment for Grade ${grade || "9"} on the topic "${topic || "Laws of Motion"}".
- Subject: ${subject || "Physics"}
- Difficulty: ${difficulty || "Medium"}

Include 4 well-structured questions:
1. One conceptual/definitional question.
2. Two application/numerical problems.
3. One real-world scenario/critical thinking question.
Include a rubrics guideline and approximate completion time at the start.
Format perfectly in Markdown.`;
  } else if (toolType === "report_comments") {
    systemInstruction = `You are an empathetic, professional educator who writes motivating, honest, and highly constructive report card comments.
${ROSTER_CONTEXT}`;
    prompt = `Draft 3 alternative professional, personalized report-card comments for student **${studentName || "Diya Patel"}**.
- Option 1: Warm & Encouraging (ideal for parent copy)
- Option 2: Objective & Academic (focus on score metrics & class presence)
- Option 3: Action-Oriented (focus on targeted remedial steps for improvement)

Incorporate their real statistics: attendance, strengths, weaknesses, and teacher observations. Write comments that give constructive pathways rather than just highlighting negatives.
Format perfectly in Markdown.`;
  } else if (toolType === "presentation") {
    systemInstruction = "You are a creative slide designer and visual education specialist.";
    prompt = `Create a slide-by-slide presentation outline for teaching:
- Topic: ${topic || "Quadratic Equations"}
- Target Audience: Grade ${grade || "10"}
- Slide Count: 6-8 slides

For each slide, specify:
- **Slide Title**
- **Visual Description/Layout Ideas** (what should be drawn on the whiteboard or screen)
- **Core Bullet Points**
- **Tutor Speaking Notes / Key Metaphor**
Format perfectly in Markdown.`;
  }

  try {
    const text = await generateText(prompt, systemInstruction);
    res.json({ result: text });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 4. AI PARENT PROGRESS REPORT ENDPOINT
app.post("/api/generate-parent-report", async (req, res) => {
  const { studentName, grade, attendance, homework, scores, strengths, weaknesses, teacherObservation, trend } = req.body;

  const systemInstruction = `You are the lead academic communication officer at BrightMinds Tutoring. Your signature is professional, motivating, and clear reports for parents.
${ROSTER_CONTEXT}`;

  const prompt = `Generate a comprehensive, formal, and visually gorgeous Parent Progress Report for:
- Student Name: ${studentName}
- Grade: ${grade}
- Attendance: ${attendance} (Trend: ${trend})
- Homework Completion: ${homework}
- Latest Scores / Performance: ${scores}
- Strengths: ${strengths}
- Weaknesses: ${weaknesses}
- Teacher Observation: "${teacherObservation}"

The progress report must contain the following polished sections:
1. **Academic Performance Dashboard**: A brief text-based dashboard displaying overall standing, attendance health, and homework rigor.
2. **Key Strengths Demonstrated**: Highlight what the student does exceptionally well with concrete examples.
3. **Areas for Targeted Focus**: Honest, constructive analysis of current gaps/weaknesses.
4. **Remediation Strategy**: The tactical gameplan that Ananya Rao is deploying to bridge these gaps.
5. **Home Recommendations**: 2 actionable things parents can support with at home (e.g. routine, workspace, tracking).
6. **Mentor Closing Note**: A supportive, warm concluding message from Tutor Ananya Rao.

Format perfectly in Markdown, using clean dividers, bullet points, and high-impact visual design.`;

  try {
    const text = await generateText(prompt, systemInstruction);
    res.json({ result: text });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 5. INSIGHT REGENERATOR ENDPOINT
app.post("/api/generate-insight", async (req, res) => {
  const { studentName, strengths, weaknesses, scores, trend, attendance } = req.body;

  const systemInstruction = `You are the ultimate predictive analytics tutor engine, providing brief, high-yield diagnostic tips specifically for Tutor Ananya Rao.
${ROSTER_CONTEXT}`;

  const prompt = `Provide a fresh predictive tutor insight and instructional tactic for student **${studentName}**:
- Trend: ${trend}
- Attendance: ${attendance}
- Latest performance: ${scores}
- Key weakness: ${weaknesses}

Deliver a highly concise paragraph (3-4 sentences max) including:
1. **Instructional Risk**: What is the immediate conceptual pitfall they face?
2. **Tactical Action**: What exact teaching method should Ananya use in the next session?
Format as a brief, punchy note starting with an appropriate emoji.`;

  try {
    const text = await generateText(prompt, systemInstruction);
    res.json({ result: text });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// OFFLINE HIGH-QUALITY MOCK GENERATOR FALLBACKS
function getMockResponse(prompt: string, systemInstruction: string): string {
  const lower = prompt.toLowerCase();

  if (lower.includes("lesson_plan") || lower.includes("lesson plan")) {
    return `### 📚 AI-Generated Lesson Plan: Introduction to Quadratic Equations
**Duration:** 60 Minutes | **Grade:** 10 | **Subject:** Mathematics

---

#### 1. Learning Objectives
- Define quadratic equations and recognize the standard form: $ax^2 + bx + c = 0$ ($a \\neq 0$).
- Solve quadratic equations using the factoring (splitting the middle term) method.
- Interpret the physical meaning of "roots" as x-intercepts of a parabola.

#### 2. Warm-Up & Hook (7 Minutes)
- **Activity:** "The Soccer Kick Challenge".
- **Visual:** Sketch a curve of a kicked soccer ball on the whiteboard. 
- **Prompt:** "If the height of the ball follows $h(t) = -5t^2 + 20t$, when does it hit the ground? How is this formula different from linear equations like $y = mx + c$?" Highlight the squared term.

#### 3. Core Instruction: Standard Form & Factoring (18 Minutes)
- **Key Metaphor:** Balancing scales. Every quadratic has a balance point (vertex) and two symmetric sides.
- **Concept Breakdown:**
  - Standard form parameters: $a$ governs width/direction, $b$ shifts the axis, $c$ is the y-intercept.
  - Factoring rule: Find two numbers that multiply to $a \\times c$ and add up to $b$.
- **Tutor Tip:** Walk through $(x + 3)(x + 2) = 0 \\Rightarrow x = -3, -2$ to show how multiplying brackets works in reverse.

#### 4. Guided Practice (15 Minutes)
- **Example 1 (Easy):** $x^2 - 5x + 6 = 0$
  - *Step 1:* Multiply to $+6$, add to $-5$. Numbers are $-2$ and $-3$.
  - *Step 2:* $(x-2)(x-3) = 0 \\Rightarrow x = 2, 3$.
- **Example 2 (Medium):** $2x^2 + 7x + 3 = 0$
  - *Step 1:* Multiply to $+6$, add to $+7$. Numbers are $+6$ and $+1$.
  - *Step 2:* Split middle term: $2x^2 + 6x + x + 3 = 0 \\Rightarrow 2x(x+3) + 1(x+3) = 0 \\Rightarrow (2x+1)(x+3) = 0 \\Rightarrow x = -1/2, -3$.

#### 5. Independent Practice & Challenge (12 Minutes)
- **Problem 1:** Solve $x^2 - x - 12 = 0$. *(Answer: x = 4, -3)*
- **Challenge Problem:** "A garden rectangular plot has width $w$ and length $w + 4$. If the area is $45\\text{ m}^2$, find its dimensions." *(Formulates to $w^2 + 4w - 45 = 0 \\Rightarrow (w+9)(w-5) = 0 \\Rightarrow w = 5\\text{m}$)*

#### 6. Formative Wrap-Up (3 Minutes)
- **Exit Ticket:** Ask the student to identify the values of $a, b, c$ in $3x - 5 = 2x^2$ and state whether the curve opens upward or downward.

#### 7. Homework Assignment
1. **Practice:** Solve $x^2 - 9x + 20 = 0$ and $x^2 + 3x - 10 = 0$.
2. **Application:** A ball is thrown up; its height is modeled by $h = -16t^2 + 64t$. Solve for $t$ when $h = 0$.
3. **Extension (Optional):** Explain what happens if there are no two numbers that multiply to $ac$ and add to $b$. (Prepares them for the quadratic formula!).`;
  }

  if (lower.includes("worksheet")) {
    const student = prompt.match(/\*\*([^*]+)\*\*/) ? prompt.match(/\*\*([^*]+)\*\*/)?.[1] : "Aarav Mehta";
    return `### 📝 Custom Remedial Worksheet: Targeted Focus for ${student}
**Prepared by:** Tutor Ananya Rao via TutorBridge AI | **Target Subject:** Geometry/Trigonometry

---

#### 🧠 Conceptual Recap: Understanding Theorems Internally
- **Circle Angle Theorem:** The angle subtended by an arc at the center of a circle is twice the angle subtended by it at any point on the remaining part of the circle.
- **Semicircle Theorem:** The angle subtended by a diameter in a semicircle is always a right angle ($90^\\circ$).
- **Cyclic Quadrilateral Rule:** Opposite angles in a cyclic quadrilateral always sum up to $180^\\circ$.

---

#### 🎯 Exercises (Scaffolded Practice)

##### **Question 1: The Angle at the Center (Visualizing Scale)**
*A circle has center $O$. Points $A$, $B$, and $C$ lie on the circumference. If angle $\\angle AOC = 130^\\circ$ at the center, calculate the value of angle $\\angle ABC$ on the major arc.*
- **Workspace Suggestion:** Draw a triangle connecting $O$ to the chord. Remember the $2:1$ ratio rule.

##### **Question 2: Semicircle Discovery**
*Segment $PQ$ is the diameter of a circle with center $O$. Point $R$ is another point on the circumference. If angle $\\angle RPQ = 35^\\circ$, calculate the value of angle $\\angle PRQ$ and angle $\\angle PQR$.*
- **Clue:** What is the rule of any triangle touching the poles of a diameter?

##### **Question 3: Opposite Connections**
*Quadrilateral $ABCD$ is cyclic (all four vertices touch the circle). If angle $\\angle DAB = 4x + 10^\\circ$ and angle $\\angle BCD = 5x - 10^\\circ$, find the value of $x$ and calculate both angles.*

---

### 🔑 Detailed Step-by-Step Answer Key & Explanations

1. **Answer 1:** Angle $\\angle ABC = 65^\\circ$.
   - *Explanation:* According to the Circle Angle Theorem, Angle at Center ($130^\\circ$) = $2 \\times$ Angle at Circumference. Therefore, $\\angle ABC = 130^\\circ / 2 = 65^\\circ$.

2. **Answer 2:** $\\angle PRQ = 90^\\circ$ and $\\angle PQR = 55^\\circ$.
   - *Explanation:* The angle subtended by the diameter is always a right angle, so $\\angle PRQ = 90^\\circ$. In $\\triangle PQR$, angles sum to $180^\\circ$. Thus, $\\angle PQR = 180^\\circ - 90^\\circ - 35^\\circ = 55^\\circ$.

3. **Answer 3:** $x = 20$; $\\angle DAB = 90^\\circ$ and $\\angle BCD = 90^\\circ$.
   - *Explanation:* Opposite angles of a cyclic quadrilateral sum to $180^\\circ$. So, $(4x+10) + (5x-10) = 180 \\Rightarrow 9x = 180 \\Rightarrow x = 20$. Substituting gives $4(20)+10 = 90^\\circ$.`;
  }

  if (lower.includes("quiz")) {
    return `### ⚡ 10-Minute Formative Quiz: Trigonometric Basics
**Class:** Math Grade 10 | **Duration:** 15 Minutes | **Total Marks:** 20

---

#### 📋 Questions

**Q1 (Multiple Choice - 3 Marks):**
If $\\sin \\theta = 3/5$ and $\\theta$ is in an acute angle, what is the value of $\\tan \\theta$?
- A) $4/5$
- B) $3/4$
- C) $4/3$
- D) $5/3$

**Q2 (Short Answer - 4 Marks):**
Evaluate without a calculator: $\\sin 30^\\circ \\times \\cos 60^\\circ + \\cos 30^\\circ \\times \\sin 60^\\circ$. Show your fractional steps.

**Q3 (Application - 5 Marks):**
A ladder leans against a vertical wall. The foot of the ladder is $6$ meters away from the wall. If the ladder makes an angle of $60^\\circ$ with the ground, what is the exact length of the ladder?

---

### 🔑 Answer Key & Misconception Insights

1. **Answer to Q1:** **B) $3/4$**
   - *Detailed Step:* Since $\\sin \\theta = \\text{Opposite}/\\text{Hypotenuse} = 3/5$, using Pythagoras theorem, Adjacent = $\\sqrt{5^2 - 3^2} = 4$. Thus, $\\tan \\theta = \\text{Opposite}/\\text{Adjacent} = 3/4$.
   - *Misconception Insight:* Students choosing A confuse tan with cos. Students choosing C invert tan as adjacent/opposite.

2. **Answer to Q2:** **$1$**
   - *Steps:* $\\sin 30^\\circ = 1/2$, $\\cos 60^\\circ = 1/2$. $\\cos 30^\\circ = \\sqrt{3}/2$, $\\sin 60^\\circ = \\sqrt{3}/2$.
   - Calculation: $(1/2 \\times 1/2) + (\\sqrt{3}/2 \\times \\sqrt{3}/2) = 1/4 + 3/4 = 4/4 = 1$. (This verifies the identity $\\sin(A+B)$ or $\\sin^2\\theta + \\cos^2\\theta = 1$!).

3. **Answer to Q3:** **$12$ meters**
   - *Steps:* Let the ladder length be $L$. Here, Adjacent = $6$m and Angle = $60^\\circ$. 
   - $\\cos 60^\\circ = \\text{Adjacent}/\\text{Hypotenuse} \\Rightarrow 1/2 = 6/L \\Rightarrow L = 12$m.`;
  }

  if (lower.includes("parent report") || lower.includes("parent_report")) {
    const student = prompt.match(/Student Name: ([^\n]+)/) ? prompt.match(/Student Name: ([^\n]+)/)?.[1].trim() : "Diya Patel";
    const status = lower.includes("diya") ? "AT RISK" : "IMPROVING";
    const scoreStr = lower.includes("diya") ? "62% ➔ 58% ➔ 51% (Midterm)" : "48% ➔ 65% ➔ 80% (Midterm)";

    return `# 📋 BrightMinds Tutoring — Parent Progress Report
**Reporting Term:** Spring Term 2026 | **Tutor:** Ananya Rao  
**Student:** **${student}** | **Grade:** ${lower.includes("diya") ? "10" : "8"}

---

### 1. Academic Performance Dashboard

| Parameter | Metric / Status | Target Range | Trend Indicator |
| :--- | :--- | :--- | :--- |
| **Attendance** | ${lower.includes("diya") ? "71%" : "95%"} | > 90% | ${lower.includes("diya") ? "⚠️ Declining (Needs Check-in)" : "📈 Steady & Reliable"} |
| **Homework Completion** | ${lower.includes("diya") ? "54%" : "92%"} | > 85% | ${lower.includes("diya") ? "🔴 Missing crucial practice" : "🟢 Diligent Submissions"} |
| **Latest Grade Standing** | ${lower.includes("diya") ? "51/100 (Midterm)" : "80/100 (Midterm)"} | Passing: > 60% | ${lower.includes("diya") ? "📉 Downward Trajectory" : "🚀 Rapid Improvement"} |

---

### 2. Key Strengths Demonstrated
- **Analytical Concepts:** Displays a strong foundational capacity in ${lower.includes("diya") ? "Organic Chemistry nomenclature and structural diagrams" : "Arithmetic basics, fractions, and decimal conversions"}.
- **Conceptual Interest:** When engaged, asks highly relevant, logical questions that prove strong latent talent.

---

### 3. Areas for Targeted Focus
- **Foundational Gaps:** Struggling significantly with ${lower.includes("diya") ? "Quadratic formulation, middle-term splitting, and Physics numerical calculations" : "Translating compound word-problems into algebraic equations"}.
- **Class Engagement:** ${lower.includes("diya") ? "Frequent leaves are causing key instructional steps to be missed, leading to cumulative gaps." : "Needs minor reinforcement to prevent careless calculation slips under high time-pressure environments."}

---

### 4. Remediation Strategy & Action Plan
1. **Interactive Scaffolding:** We will break complex formulas down into visual flowcharts rather than purely algebraic manipulation.
2. **Confidence-Building Sprints:** Spend the first 10 minutes of every lesson doing high-success practice sprints to boost engagement and confidence.
3. **Weekly Practice Checks:** Implement a mandatory Friday check-in to ensure homework is not piled up until the final hour.

---

### 5. At-Home Recommendations for Parents
- **Dedicated Study Routine:** Help establish a distraction-free 45-minute block specifically for revision on the day of tutoring.
- **Progress Tracking:** Check their TutorBridge workspace folder weekly to make sure the recommended homework is attempted before our sessions.

---

### 6. Mentor Closing Note
*"Every student's academic path has unique valleys and peaks. With consistent attendance and focused remedial exercises, I am fully confident we can turn challenges into permanent strengths. Let's work hand-in-hand to restore their momentum!"*

**Warm regards,**  
**Ananya Rao**  
*Founder, BrightMinds Tutoring*`;
  }

  if (lower.includes("report_comments") || lower.includes("report card comments")) {
    const student = prompt.match(/\*\*([^*]+)\*\*/) ? prompt.match(/\*\*([^*]+)\*\*/)?.[1] : "Diya Patel";
    return `### 📝 Recommended Report Card Comments for ${student}

Here are three tailored professional options to use for school report cards or final assessment dossiers:

#### 🌟 Option 1: Warm & Encouraging (Ideal for Parent Handout)
> "${student} has shown great potential this term, particularly in understanding the core conceptual frameworks of science. While some recent exam results have not fully reflected their capabilities, I am highly encouraged by their moments of analytical insight. With more regular practice on homework worksheets and consistent lesson attendance, I am confident they will build the self-assurance needed to excel."

#### 📊 Option 2: Objective & Academic (Metric-Focused)
> "${student}'s midterm average stands at ${lower.includes("diya") ? "51%" : "80%"} with an attendance record of ${lower.includes("diya") ? "71%" : "95%"}. They display strong proficiency in core theory components but encounter consistent challenges in calculation mechanics and multi-step math problems. Improving their homework completion rate from ${lower.includes("diya") ? "54%" : "92%"} to above 85% is a necessary requirement to stabilize their learning milestones."

#### 🎯 Option 3: Action-Oriented (Focused on Remedial Next Steps)
> "To accelerate ${student}'s academic trajectory next term, we will implement a targeted two-step action plan: first, initiating the session with short 10-minute algebraic review sprints to master base equations; second, dedicating focused practice towards parsing multi-step word problems. Establishing a structured daily 20-minute study routine at home will further solidify these core topics."`;
  }

  // Fallback for general mentoring chat
  return `### 💡 AI Mentor Tactic: Strengthening Student Learning

Thank you for bringing up this query. For private tutoring, especially in coaching environments, here is a targeted approach:

#### 1. Diagnosing the Core Blocker
- **Conceptual vs. Execution Gaps:** Check if they struggle with *what* the topic is (conceptual) or *how* to calculate it (execution).
- **Time Pressure:** Many coaching students know the material but freeze during tests. Run timed 5-minute drills to desensitize them to exam timers.

#### 2. Actionable Tutor Strategy
- **Visual Mapping:** Use color-coded notes. For example, in algebra, keep variables in blue and constants in orange.
- **The "Teach-Me-Back" Rule:** In the last 5 minutes of your session, have the student teach the topic back to you. This is the single most effective way to lock in conceptual mastery.

#### 3. Roster Insights Connection
- **Diya Patel:** Needs immediate intervention. Since her attendance is dropping ($71\\%$), suggest scheduling a short, gentle check-in phone call with her mother, Meera Patel, to align on schedules.
- **Vihaan Reddy:** Could benefit greatly from a visual formula bank for trigonometry identities to reference while working on homework.

*Would you like me to generate a personalized practice outline or diagnostic quiz for any of these areas?*`;
}

// Vite / static file serving integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production files from /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`TutorBridge custom backend running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
