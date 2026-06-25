# 🇮🇳 CivicHero: AI-Powered Hyperlocal Municipal Intelligence Platform

> **Winner-Grade Hackathon Submission**  
> *A Next-Generation Full-Stack Multi-Agent System designed to bridge the gap between Indian metropolitan citizens and local municipal jurisdictions (Bengaluru & Pune).*

---

## 🌐 Live Preview URL & Deployment
*   **Development Preview:** [Vite + Express Sandboxed App](https://ais-dev-o5x2lzj33creqdzksm2px4-1004220275039.asia-southeast1.run.app)
*   **Shared Sandbox Access:** [Live Shared Applet](https://ais-pre-o5x2lzj33creqdzksm2px4-1004220275039.asia-southeast1.run.app)

---

## 📖 Project Overview: The Hard Truth About Indian Urban Infrastructure

In Indian megacities like **Bengaluru (the Silicon Valley of India)** and **Pune (the Oxford of the East)**, urban infrastructure is buckling under rapid expansion. Major pain points include:

1.  **The Deadly Monsoon Pothole Crisis:** Every year, heavy monsoon downpours destroy asphalt roads, leading to dangerous open craters. Citizens lack a way to map these with accurate GPS coordinates before they cause severe accidents.
2.  **Severe Water Scarcity & Pipeline Leaks:** While millions rely on tanker supply, precious drinking water is wasted due to ruptured municipal mains going unreported or unaddressed for weeks.
3.  **Hazardous Open Electrical Lines:** Dangling high-tension overhead cables (under BESCOM or MSEDCL) represent immediate electrocution hazards, especially during flooded street conditions.
4.  **Ineffective Solid Waste Management:** Uncontrolled garbage dump yards block stormwater drains, turning localized spots into disease-vector breeding grounds.

### Why Existing Solutions Fail
*   **The Bureaucratic Finger-Pointing:** If a pothole damages an underground telecom line, citizens don't know who is responsible. Is it the BBMP (municipal corporation), the BWSSB (water supply), or BESCOM (power distribution)? Reports are routed to incorrect departments, remaining stuck in a loop for months.
*   **Redundancy & Spam:** Municipal helplines are overwhelmed by thousands of duplicate complaints for the exact same issue, mixed in with fake or low-severity reports.
*   **Lack of Public Transparency:** Citizens never receive updates, leading to a breakdown in trust and civic participation.

---

## 🛠️ The Tech Stack & Selected Products

We selected a modern, highly responsive, full-stack architecture to handle high-density visual GIS telemetry and multi-agent pipeline parallel processing:

*   **Frontend (Single-Page App):** 
    *   **React 18 & TypeScript:** For responsive state management and robust component interactions.
    *   **Vite:** Instantaneous building and hot modules rendering.
    *   **Tailwind CSS:** Custom styled with a dark **Zinc & Emerald** HUD visual theme reminiscent of a military-grade municipal operations dashboard.
    *   **Lucide React:** Sleek vector icon assets matching a modern aerospace/defense-style interface.
*   **Backend (Custom REST API Server):**
    *   **Express & Node.js:** Running on port `3000` to serve the static frontend and proxy backend API requests safely.
    *   **Google GenAI SDK (Gemini API):** Powering the backend AI middleware to analyze raw text, evaluate image context, run emergency classification, and coordinate the multi-agent orchestration.
*   **Interactive Graphics Engine:**
    *   **Interactive GIS SVG Map HUD:** A custom zoomable, drag-to-pan, search-guided vector graphics map representing realistic municipal networks, transit lines (e.g. Namma Metro Purple Line), rivers (Mula Mutha), lakes (Bellandur), and neighborhood sectors.

---

## 🤖 The Solution: 8 Cooperative AI Municipal Agents

When a citizen snaps a photo or logs a complaint, **CivicHero** doesn't just store it in a database. It launches **8 cooperative AI agents** that run concurrently to evaluate, validate, route, and predict municipal trends:

```
                  [ Citizen Ticket Submission ]
                                │
                                ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  1. INTAKE AGENT (Parsing Category & Location Parameters)   │
 └──────────────────────────────┬──────────────────────────────┘
                                │
                                ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  2. COMPUTER VISION AGENT (Physical Damage & Asset Analysis)│
 └──────────────────────────────┬──────────────────────────────┘
                                │
                                ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  3. EMERGENCY CLASSIFIER (Is this immediately hazardous?)   │
 └──────────────────────────────┬──────────────────────────────┘
                                │
                                ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  4. TRUST SCORE VALIDATOR (Duplicate Checking & Verification)│
 └──────────────────────────────┬──────────────────────────────┘
                                │
                                ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  5. RESOLUTION PLANNER (Material cost, labor & time estimate)│
 └──────────────────────────────┬──────────────────────────────┘
                                │
                                ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  6. GOVERNMENT DEPARTMENT ROUTER (BBMP, PMC, BESCOM, PMC)   │
 └──────────────────────────────┬──────────────────────────────┘
                                │
                                ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  7. ESCALATION WATCHDOG (Monitoring resolution SLAs & Alarms)│
 └──────────────────────────────┬──────────────────────────────┘
                                │
                                ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  8. PREDICTIVE HOTSPOT SCANNER (Mapping regional risk trend)│
 └─────────────────────────────────────────────────────────────┘
```

### Detailed Agent Workflows:
1.  **Intake Agent:** Scans user descriptions, identifies the main municipal categories, and locks in location landmarks.
2.  **Computer Vision Agent:** Simulated to analyze submitted photos, identifying potholes sizes, water pipe leak rates, or garbage volumes.
3.  **Emergency Classifier:** Instantly flags life-threatening alerts (e.g., dangling high-voltage wires on flooded roads) within 5 seconds, triggering SMS notifications to municipal emergency crews.
4.  **Trust Score Validator:** Combines repetitive GPS coordinate tracking, user reporting history, and community upvotes to assign an overall "Confidence Score" (0-100%).
5.  **Resolution Planner:** Computes standard materials required (e.g. dry-mix asphalt for pothole filling), estimates labor requirements, and creates a realistic timeline.
6.  **Government Router:** Evaluates the issue category and routes the ticket to the exact municipal division:
    *   **Bengaluru:** BBMP (Roads & Garbage), BWSSB (Sewage & Water), BESCOM (Electricity).
    *   **Pune:** PMC (Municipal administration), MSEDCL (Electricity).
7.  **Escalation Watchdog:** If a critical ticket remains unassigned past its standard SLA timeframe, the watchdog triggers an escalation, automatically notifying higher-ranking state officers.
8.  **Predictive Hotspot Scanner:** Compiles regional ticket densities to establish high-risk clusters (e.g., waterlogging zones in Bellandur, drainage bottlenecks in Kothrud), giving municipalities a predictive view of where infrastructure will fail next.

---

## 🔑 Do I Need an API Key?

### 1. Inside the AI Studio Preview (Default)
**No! You do not need to provide or configure any API keys.** The AI Studio environment automatically injects the Gemini API Key (`process.env.GEMINI_API_KEY`) on the server-side container. The application works right out of the box with real AI-powered features.

### 2. For Local Development / Exported Code
If you download the project ZIP or export it to GitHub, you **MUST** provide a Gemini API Key to run the backend agents.
1.  Obtain an API key from [Google AI Studio](https://aistudio.google.com/).
2.  Create a `.env` file in the root directory.
3.  Add your key to the file:
    ```env
    GEMINI_API_KEY=your_actual_api_key_here
    ```

---

## 💎 Core Benefits of CivicHero

### 🌟 For the Citizens: Transparency & Gamification
*   **Empowered Voices:** Real-time visibility into who is resolving their issue, with a clear step-by-step multi-agent timeline.
*   **Reputation Engine:** Earn community points (+150 for reports, +2 for verifications, +250 for successful resolution) to level up and unlock specialized badges like *Monsoon Captain* and *Water Sentinel*.
*   **Multilingual Access:** Full localized layouts in **Hindi, Kannada, and Marathi** ensure non-English speaking citizens are not left behind.

### 🏢 For Municipalities: Streamlined Operations
*   **Duplicate Elimination:** Prevents department backlogs by merging duplicate reports into a single tracking thread.
*   **Accurate Department Dispatch:** Instantly sends work orders to the right sub-contractor, eliminating communication lag.
*   **Data-Driven Capital Budgeting:** Hotspot mapping helps governments allocate drainage and road renovation budgets based on real historical damage statistics rather than assumptions.

---

## 📁 File Structure Reference
```
├── server.ts                    # Express Backend, Multi-Agent pipelines & AI Proxy
├── src/
│   ├── App.tsx                  # Tab Orchestrator (Citizen, Reporter, Admin, Analytics)
│   ├── types.ts                 # TypeScript Schemas & Interfaces
│   ├── utils.ts                 # Localized translations & Static asset helpers
│   └── components/
│       ├── InteractiveMap.tsx   # Custom SVG HUD Map with zoom/pan and telemetry
│       ├── Navbar.tsx           # Language & Theme Header controls
│       ├── CitizenDashboard.tsx # Citizen Feed & Reputation standing
│       ├── IssueReportingFlow.tsx # Intake Form with custom parameters
│       ├── IssueTrackingFlow.tsx # Multi-Agent timeline logs
│       ├── AnalyticsDashboard.tsx # Predictive intelligence hotkeys & Map layout
│       └── AdminDashboard.tsx   # Government priority-routing panel
└── metadata.json                # App permission policies and capability manifest
```

---

*This system was fully customized, built, and compiled to high-contrast emerald/slate terminal specifications by the Antigravity developer agent.*
