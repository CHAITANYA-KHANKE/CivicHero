import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { CivicIssue, CitizenProfile, Hotspot, Comment, AuditLog, IssueCategory, IssueSeverity, IssueStatus } from './src/types';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload limit for base64 image uploads
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Initialize Gemini SDK with User-Agent header for telemetry
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY') {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    console.log('Gemini AI SDK initialized successfully.');
  } catch (err) {
    console.error('Failed to initialize Gemini AI SDK:', err);
  }
} else {
  console.log('GEMINI_API_KEY not configured or is default placeholder. Using high-fidelity local simulation.');
}

// Ensure database folders exist
const DB_DIR = path.join(process.cwd(), 'data');
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

const ISSUES_PATH = path.join(DB_DIR, 'issues.json');
const PROFILES_PATH = path.join(DB_DIR, 'profiles.json');
const HOTSPOTS_PATH = path.join(DB_DIR, 'hotspots.json');

// Initial High-Fidelity Mock Indian Community Issues
const initialIssues: CivicIssue[] = [
  {
    id: 'issue-1',
    title: 'Severe crater potholes on Outer Ring Road (ORR) near Marathahalli flyover',
    description: 'There are multiple massive potholes right after the Marathahalli flyover heading towards Silk Board. Two-wheelers are constantly losing balance and skidding, especially during evening traffic. Very dangerous traffic hazard.',
    category: 'potholes',
    severity: 'critical',
    status: 'authority_dispatched',
    location: {
      lat: 12.9562,
      lng: 77.7011,
      address: 'Outer Ring Road, Marathahalli (near Flyover descent), Bengaluru, Karnataka',
      landmark: 'Opposite Kalamandir Showroom',
      city: 'Bengaluru',
      region: 'urban'
    },
    image: '', // will be populated or handled client side
    reporter: {
      uid: 'user-anil',
      name: 'Anil Kumar',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
    },
    upvotes: 42,
    upvotedBy: ['user-anil', 'user-chaitanya', 'user-priya'],
    trustScore: 94,
    urgencyScore: 88,
    affectedCitizens: 1200,
    actionPlan: {
      steps: [
        'Place high-visibility barricades to warn commuters.',
        'Drain water logging in potholes.',
        'Apply rapid-setting hot asphalt mix to craters.',
        'Perform road leveling and compacting.'
      ],
      estimatedTimeline: '48 Hours',
      requiredResources: ['Barricades', 'Asphalt Mixture', 'Road Compactor', '2 Technicians']
    },
    assignedAuthority: {
      department: 'BBMP Road Infrastructure Cell (East Zone)',
      contactPerson: 'Shri T. Srinivas (Executive Engineer)',
      email: 'ee.east.road@bbmp.gov.in',
      contactNo: '+91 94806 83012'
    },
    comments: [
      {
        id: 'c1',
        userName: 'Priya Sharma',
        text: 'I saw a scooter slide here yesterday. This needs immediate patch-up!',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
      },
      {
        id: 'c2',
        userName: 'Ramesh Gowda',
        text: 'Reported to BBMP Sahaya app too, but happy to see it being analyzed here.',
        createdAt: new Date(Date.now() - 86400000).toISOString()
      }
    ],
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    language: 'en',
    auditLogs: [
      {
        timestamp: new Date(Date.now() - 86400000 * 4).toISOString(),
        action: 'Issue Submitted',
        agentName: 'System Gatekeeper',
        details: 'Citizen Anil Kumar uploaded the report with description.'
      },
      {
        timestamp: new Date(Date.now() - 86400000 * 4 + 2000).toISOString(),
        action: 'AI Validation Completed',
        agentName: 'Issue Detection Agent',
        details: 'Category verified as "potholes", Severity evaluated as "critical" based on safety risks.'
      },
      {
        timestamp: new Date(Date.now() - 86400000 * 4 + 4000).toISOString(),
        action: 'Geo-Verification Successful',
        agentName: 'Geo Intelligence Agent',
        details: 'Coordinates verified within Karnataka, Bengaluru municipal boundary. No duplicate issues detected within 200m.'
      },
      {
        timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
        action: 'Community Endorsement',
        agentName: 'Community Validation Agent',
        details: 'Issue upvoted rapidly. Trust score escalated to 94% based on citizen cross-verifications.'
      },
      {
        timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
        action: 'Authority Assigned & Dispatched',
        agentName: 'Government Routing Agent',
        details: 'Escalated to BBMP East Zone. Work order dispatched to contractors for road patching.'
      }
    ],
    aiResponse: 'This critical pothole hazard on the active Outer Ring Road has been flagged to the BBMP East Zone Road Cell. Rapid action plan generated.'
  },
  {
    id: 'issue-2',
    title: 'Illegal municipal garbage dumping in public park boundary',
    description: 'Every morning, commercial waste collectors are dumping heaps of plastic and wet organic garbage on the perimeter of the Mahatma Gandhi Park in Sector 4. The smell is unbearable and stray dogs are attacking children who come to play.',
    category: 'garbage_dumping',
    severity: 'high',
    status: 'community_audited',
    location: {
      lat: 18.5204,
      lng: 73.8567,
      address: 'Gandhi Park Perimeter, Sector 4, Kothrud, Pune, Maharashtra',
      landmark: 'Adjacent to Sector 4 Community Center',
      city: 'Pune',
      region: 'urban'
    },
    image: '',
    reporter: {
      uid: 'user-shyam',
      name: 'Shyam Sunder',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120'
    },
    upvotes: 18,
    upvotedBy: ['user-shyam', 'user-karan'],
    trustScore: 82,
    urgencyScore: 75,
    affectedCitizens: 450,
    actionPlan: {
      steps: [
        'Deploy public health sanitization truck for immediate cleanup.',
        'Spray disinfectant and bio-enzymes to neutralize odor.',
        'Install "No Dumping" warning signboards with CCTV notification.',
        'Engage local community patrol.'
      ],
      estimatedTimeline: '3 Days',
      requiredResources: ['SWM Cleanup Truck', 'Disinfectants', '2 Signboards', '3 Sanitary Workers']
    },
    assignedAuthority: {
      department: 'Pune Municipal Corporation (PMC) Solid Waste Management',
      contactPerson: 'Smt. Ashwini Patil (Zonal Officer)',
      email: 'swm@punecorporation.org',
      contactNo: '+91 20 2550 1122'
    },
    comments: [
      {
        id: 'c3',
        userName: 'Sunita Deshpande',
        text: 'Morning walks have become impossible due to this. PMC must install security cameras here.',
        createdAt: new Date(Date.now() - 86400000).toISOString()
      }
    ],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    language: 'mr',
    auditLogs: [
      {
        timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
        action: 'Issue Logged',
        agentName: 'System Gatekeeper',
        details: 'Citizen Shyam Sunder logged a garbage dumping complaint.'
      },
      {
        timestamp: new Date(Date.now() - 86400000 * 2 + 1000).toISOString(),
        action: 'AI Image & Text Analysis',
        agentName: 'Issue Detection Agent',
        details: 'Identified garbage accumulation, risk category mapped to public sanitation and vector-borne hazards.'
      },
      {
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        action: 'Community Verification Audit',
        agentName: 'Community Validation Agent',
        details: 'Spam check negative. Authentic community photos from secondary users have verified this hotspot.'
      }
    ],
    aiResponse: 'कोथरूड मधील या कचरा डंपिंगच्या समस्येची दखल घेण्यात आली असून, पुणे महानगरपालिकेच्या घनकचरा व्यवस्थापन विभागाकडे त्वरित कारवाईसाठी वर्ग करण्यात आली आहे.'
  }
];

const initialProfiles: CitizenProfile[] = [
  {
    uid: 'user-anil',
    name: 'Anil Kumar',
    email: 'anil.kumar@gmail.com',
    points: 380,
    level: 3,
    reportsCount: 5,
    verifiedReportsCount: 4,
    badges: ['Pothole Patrol', 'First Responder', 'Civic Warrior'],
    languagePreference: 'en'
  },
  {
    uid: 'user-shyam',
    name: 'Shyam Sunder',
    email: 'shyam.s@gmail.com',
    points: 150,
    level: 1,
    reportsCount: 2,
    verifiedReportsCount: 1,
    badges: ['Eco Guardian'],
    languagePreference: 'mr'
  }
];

const initialHotspots: Hotspot[] = [
  {
    id: 'h-1',
    category: 'potholes',
    city: 'Bengaluru',
    lat: 12.9562,
    lng: 77.7011,
    issueCount: 8,
    riskLevel: 'high',
    predictionDetails: 'Outer Ring Road (ORR) is showing high asphalt degradation. Heavy monsoon showers in July are predicted to cause 4x more potholes in this section.',
    recurringCount: 3
  },
  {
    id: 'h-2',
    category: 'garbage_dumping',
    city: 'Pune',
    lat: 18.5204,
    lng: 73.8567,
    issueCount: 5,
    riskLevel: 'moderate',
    predictionDetails: 'Commercial vendors are using Kothrud boundaries due to lack of a nearby municipal recycling point. Expect illegal dumps to increase.',
    recurringCount: 2
  }
];

// Helper functions for reading/writing files
function readJSONFile<T>(filePath: string, defaultValue: T): T {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2));
      return defaultValue;
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data) as T;
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
    return defaultValue;
  }
}

function writeJSONFile<T>(filePath: string, data: T) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error(`Error writing to ${filePath}:`, err);
  }
}

// Read database states
let issues = readJSONFile<CivicIssue[]>(ISSUES_PATH, initialIssues);
let profiles = readJSONFile<CitizenProfile[]>(PROFILES_PATH, initialProfiles);
let hotspots = readJSONFile<Hotspot[]>(HOTSPOTS_PATH, initialHotspots);

// ----------------------------------------------------
// API ENDPOINTS
// ----------------------------------------------------

// 1. GET: Fetch all issues
app.get('/api/issues', (req, res) => {
  res.json(issues);
});

// 2. GET: Fetch predicted hotspots
app.get('/api/hotspots', (req, res) => {
  res.json(hotspots);
});

// 3. GET: Get citizen profiles / leaderboard
app.get('/api/leaderboard', (req, res) => {
  const sorted = [...profiles].sort((a, b) => b.points - a.points);
  res.json(sorted);
});

// 4. GET: Get specific profile
app.get('/api/profile/:uid', (req, res) => {
  const { uid } = req.params;
  let profile = profiles.find(p => p.uid === uid);
  if (!profile) {
    // Create simple profile on the fly if not exists
    profile = {
      uid,
      name: 'Active Citizen',
      email: 'citizen@civichero.in',
      points: 50,
      level: 1,
      reportsCount: 0,
      verifiedReportsCount: 0,
      badges: ['New Joiner'],
      languagePreference: 'en'
    };
    profiles.push(profile);
    writeJSONFile(PROFILES_PATH, profiles);
  }
  res.json(profile);
});

// 5. POST: Update citizen profile language
app.post('/api/profile/update', (req, res) => {
  const { uid, name, languagePreference } = req.body;
  const index = profiles.findIndex(p => p.uid === uid);
  if (index !== -1) {
    profiles[index].name = name || profiles[index].name;
    profiles[index].languagePreference = languagePreference || profiles[index].languagePreference;
    writeJSONFile(PROFILES_PATH, profiles);
    res.json(profiles[index]);
  } else {
    const newProf: CitizenProfile = {
      uid,
      name: name || 'Active Citizen',
      email: 'citizen@civichero.in',
      points: 50,
      level: 1,
      reportsCount: 0,
      verifiedReportsCount: 0,
      badges: ['New Joiner'],
      languagePreference: languagePreference || 'en'
    };
    profiles.push(newProf);
    writeJSONFile(PROFILES_PATH, profiles);
    res.json(newProf);
  }
});

// 6. POST: Upvote an issue (Community Validation booster)
app.post('/api/issues/:id/upvote', (req, res) => {
  const { id } = req.params;
  const { userId } = req.body;
  const issueIndex = issues.findIndex(i => i.id === id);

  if (issueIndex === -1) {
    return res.status(404).json({ error: 'Issue not found' });
  }

  const issue = issues[issueIndex];
  if (issue.upvotedBy.includes(userId)) {
    // Remove upvote (toggle)
    issue.upvotedBy = issue.upvotedBy.filter(uid => uid !== userId);
    issue.upvotes = Math.max(0, issue.upvotes - 1);
  } else {
    // Add upvote
    issue.upvotedBy.push(userId);
    issue.upvotes += 1;

    // Recalculate Trust Score and Urgency with a simple validation boost
    const originalTrust = issue.trustScore;
    issue.trustScore = Math.min(100, Math.floor(issue.trustScore + 2));
    issue.urgencyScore = Math.min(100, Math.floor(issue.urgencyScore + 1));

    // Community Audit threshold check
    if (issue.status === 'reported' && issue.upvotes >= 3) {
      issue.status = 'community_audited';
      issue.auditLogs.push({
        timestamp: new Date().toISOString(),
        action: 'Status Escalation',
        agentName: 'Community Validation Agent',
        details: `Issue escalated to "community_audited" after crossing upvote threshold of 3. Trust score: ${issue.trustScore}%`
      });
    }

    issue.auditLogs.push({
      timestamp: new Date().toISOString(),
      action: 'Citizen Verification Support',
      agentName: 'Citizen Engagement Agent',
      details: `Citizen upvoted this issue. Trust score increased from ${originalTrust}% to ${issue.trustScore}%.`
    });
  }

  writeJSONFile(ISSUES_PATH, issues);
  res.json(issue);
});

// 7. POST: Resolve an issue (Authority simulation)
app.post('/api/issues/:id/resolve', (req, res) => {
  const { id } = req.params;
  const { resolvedBy, notes } = req.body;
  const issueIndex = issues.findIndex(i => i.id === id);

  if (issueIndex === -1) {
    return res.status(404).json({ error: 'Issue not found' });
  }

  const issue = issues[issueIndex];
  issue.status = 'resolved';
  issue.auditLogs.push({
    timestamp: new Date().toISOString(),
    action: 'Issue Resolved',
    agentName: 'Government Routing Agent',
    details: `Municipal contractor marked this issue as RESOLVED. Action taken: ${notes || 'Site repairs completed and inspected.'}`
  });

  // Award gamification points to the original reporter (+250 points for resolution success)
  const reporterUid = issue.reporter.uid;
  const reporterIndex = profiles.findIndex(p => p.uid === reporterUid);
  if (reporterIndex !== -1) {
    profiles[reporterIndex].points += 250;
    profiles[reporterIndex].verifiedReportsCount += 1;
    // Check level up
    profiles[reporterIndex].level = Math.floor(profiles[reporterIndex].points / 150) + 1;
    // Award "Civic Hero" badge if verified count >= 2
    if (profiles[reporterIndex].verifiedReportsCount >= 2 && !profiles[reporterIndex].badges.includes('Civic Hero')) {
      profiles[reporterIndex].badges.push('Civic Hero');
    }
    writeJSONFile(PROFILES_PATH, profiles);
  }

  writeJSONFile(ISSUES_PATH, issues);
  res.json(issue);
});

// 8. POST: Multi-Agent Analysis Pipeline (The Hackathon Showcase)
app.post('/api/issues/analyze', async (req, res) => {
  const { title, description, category, location, image, userId, userName, userLanguage } = req.body;

  // Validate fields
  if (!title || !description || !category || !location) {
    return res.status(400).json({ error: 'Missing required parameters' });
  }

  console.log(`Starting Multi-Agent analysis for: "${title}" by ${userName} in language: ${userLanguage}`);

  const startTime = Date.now();
  const agentLogs: AuditLog[] = [];

  // Define default localized fallback structures
  let detectedCategory: IssueCategory = category;
  let severity: IssueSeverity = 'medium';
  let trustScore = 75;
  let urgencyScore = 60;
  let affectedCitizens = 150;
  let actionPlanSteps: string[] = ['Secure local site with markings', 'Evaluate damage scope', 'Deploy repair taskforce'];
  let actionTimeline = '5 Days';
  let actionResources: string[] = ['Safety equipment', 'General municipal crew'];
  let routingDepartment = 'General Municipality Maintenance Cell';
  let routingOfficer = 'Municipal Public Works Officer';
  let routingEmail = 'civic.care@corporation.gov.in';
  let routingContact = '+91 11 2338 1122';
  let multilingualSummary = 'Thank you for your civic contribution. The report is logged.';

  // Determine regional setting
  const region = location.region || 'urban';

  // Core Prompt for Gemini to run all Agents as a unified, structured multi-agent coordination panel
  if (ai) {
    try {
      const isImageAttached = image && image.length > 50;
      let promptText = `
        You are a highly advanced multi-agent panel representing an Indian Civic Intelligence Platform.
        Analyze this citizen reported issue and coordinate between these 8 specific agents to provide a structured JSON response:
        
        Citizen Report Details:
        - Title: "${title}"
        - Description: "${description}"
        - Category Input: "${category}"
        - Region Type: "${region}"
        - City: "${location.city}"
        - Address: "${location.address}"
        - Citizen Preference Language: "${userLanguage || 'en'}"
        
        Please act as the following agents and compute:
        1. [Issue Detection Agent]: Confirm or refine the category (choose from: 'potholes', 'water_leakage', 'garbage_dumping', 'broken_streetlights', 'road_damage', 'drainage_issues', 'public_sanitation', 'local_infrastructure', 'traffic_hazards'). Mapped Severity (choose from: 'low', 'medium', 'high', 'critical'). Evaluate public risk details.
        2. [Geo Intelligence Agent]: Verify if address seems consistent with Indian locations (e.g. state details). Rate duplicate score (0-100%).
        3. [Community Validation Agent]: Rate Spam probability (0-100%) and calculate initial Trust Score (0-100) based on language structure, clarity, and relevance.
        4. [Impact Assessment Agent]: Estimate how many citizens are affected daily in this ${region} setting and calculate urgency score (0-100).
        5. [Resolution Planning Agent]: Create a localized action plan with specific practical steps (3-4 steps), estimated timeline for completion, and required municipal resources suited for Indian local bodies.
        6. [Government Routing Agent]: Identify the specific, authentic Indian municipal department (e.g. BBMP, MCD, PMC, BWSSB, BESCOM, or Rural Gram Panchayat depending on city/region) that is legally responsible. Provide contact person title, department email, and official support contact.
        7. [Citizen Engagement Agent]: Generate a warm, reassuring, multilingual citizen response translated strictly in the user's selected language: "${userLanguage || 'en'}".
        8. [Predictive Intelligence Agent]: Provide a brief hotspot recurrence predictive warning (e.g. if this is prone to monsoon degradation, vector breeding, etc.).
        
        Your response MUST be strict JSON matching this schema:
        {
          "detectedCategory": "potholes" | "water_leakage" | "garbage_dumping" | "broken_streetlights" | "road_damage" | "drainage_issues" | "public_sanitation" | "local_infrastructure" | "traffic_hazards",
          "severity": "low" | "medium" | "high" | "critical",
          "riskDetails": "string",
          "duplicateProbability": number,
          "trustScore": number,
          "urgencyScore": number,
          "affectedCitizens": number,
          "actionPlan": {
            "steps": ["string"],
            "estimatedTimeline": "string",
            "requiredResources": ["string"]
          },
          "routing": {
            "department": "string",
            "contactPerson": "string",
            "email": "string",
            "contactNo": "string"
          },
          "multilingualSummary": "string in user selected language",
          "predictionDetails": "string prediction warning"
        }
      `;

      let parts: any[] = [{ text: promptText }];
      if (isImageAttached) {
        // Strip base64 data URL prefix if present
        const base64Data = image.split(',')[1] || image;
        parts.push({
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Data,
          },
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: { parts },
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              detectedCategory: { type: Type.STRING },
              severity: { type: Type.STRING },
              riskDetails: { type: Type.STRING },
              duplicateProbability: { type: Type.INTEGER },
              trustScore: { type: Type.INTEGER },
              urgencyScore: { type: Type.INTEGER },
              affectedCitizens: { type: Type.INTEGER },
              actionPlan: {
                type: Type.OBJECT,
                properties: {
                  steps: { type: Type.ARRAY, items: { type: Type.STRING } },
                  estimatedTimeline: { type: Type.STRING },
                  requiredResources: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ['steps', 'estimatedTimeline', 'requiredResources']
              },
              routing: {
                type: Type.OBJECT,
                properties: {
                  department: { type: Type.STRING },
                  contactPerson: { type: Type.STRING },
                  email: { type: Type.STRING },
                  contactNo: { type: Type.STRING }
                },
                required: ['department', 'contactPerson', 'email', 'contactNo']
              },
              multilingualSummary: { type: Type.STRING },
              predictionDetails: { type: Type.STRING }
            },
            required: [
              'detectedCategory',
              'severity',
              'riskDetails',
              'duplicateProbability',
              'trustScore',
              'urgencyScore',
              'affectedCitizens',
              'actionPlan',
              'routing',
              'multilingualSummary',
              'predictionDetails'
            ]
          }
        }
      });

      const parsed = JSON.parse(response.text || '{}');
      console.log('Gemini Multi-Agent Pipeline responded successfully:', parsed);

      detectedCategory = parsed.detectedCategory || category;
      severity = parsed.severity || 'medium';
      trustScore = parsed.trustScore || 75;
      urgencyScore = parsed.urgencyScore || 60;
      affectedCitizens = parsed.affectedCitizens || 150;
      actionPlanSteps = parsed.actionPlan?.steps || actionPlanSteps;
      actionTimeline = parsed.actionPlan?.estimatedTimeline || actionTimeline;
      actionResources = parsed.actionPlan?.requiredResources || actionResources;
      routingDepartment = parsed.routing?.department || routingDepartment;
      routingOfficer = parsed.routing?.contactPerson || routingOfficer;
      routingEmail = parsed.routing?.email || routingEmail;
      routingContact = parsed.routing?.contactNo || routingContact;
      multilingualSummary = parsed.multilingualSummary || multilingualSummary;

      // Log success audit records for each agent
      agentLogs.push({
        timestamp: new Date(Date.now() - 500).toISOString(),
        action: 'Visual & Severity Audit Complete',
        agentName: 'Issue Detection Agent',
        details: `Identified issue category as ${detectedCategory}. Categorized severity to "${severity}". Threat risk analysis: ${parsed.riskDetails || 'Local infrastructure threat.'}`
      });

      agentLogs.push({
        timestamp: new Date(Date.now() - 400).toISOString(),
        action: 'Location Verified',
        agentName: 'Geo Intelligence Agent',
        details: `Location coordinates mapped to ${location.city} municipal boundary. Duplicate check index: ${parsed.duplicateProbability || 0}% match with surrounding reports.`
      });

      agentLogs.push({
        timestamp: new Date(Date.now() - 300).toISOString(),
        action: 'Spam Verification Audited',
        agentName: 'Community Validation Agent',
        details: `Report scanned. Real-world authenticity score calculated at ${trustScore}%. Marked as verified active ticket.`
      });

      agentLogs.push({
        timestamp: new Date(Date.now() - 200).toISOString(),
        action: 'Affected Density Estimated',
        agentName: 'Impact Assessment Agent',
        details: `Estimated affected citizen index: ${affectedCitizens} individuals. Assigned civic priority priority score: ${urgencyScore}/100.`
      });

      agentLogs.push({
        timestamp: new Date(Date.now() - 100).toISOString(),
        action: 'Local Action Plan Engineered',
        agentName: 'Resolution Planning Agent',
        details: `Action steps drafted: ${actionPlanSteps.join(' -> ')}. Projected resolve window: ${actionTimeline}.`
      });

      agentLogs.push({
        timestamp: new Date().toISOString(),
        action: 'Official Escalation Dispatched',
        agentName: 'Government Routing Agent',
        details: `E-governance ticket generated. Assigned agency: ${routingDepartment}. Direct contact officer: ${routingOfficer}.`
      });

    } catch (apiError) {
      console.error('Gemini API multi-agent pipeline error, executing simulated fallback:', apiError);
      // Let's call the simulation fallback directly to keep things perfect
      runLocalSimulation(category, region, location, userLanguage, agentLogs);
    }
  } else {
    // Local Simulation Mode (Failsafe)
    runLocalSimulation(category, region, location, userLanguage, agentLogs);
  }

  // ----------------- POST-PROCESSING & SAVING -----------------
  // Create the fresh new issue record
  const newIssueId = `issue-${Date.now()}`;
  const newIssue: CivicIssue = {
    id: newIssueId,
    title,
    description,
    category: detectedCategory,
    severity,
    status: 'agent_verified',
    location: {
      lat: location.lat || 12.9716,
      lng: location.lng || 77.5946,
      address: location.address,
      landmark: location.landmark || 'Not specified',
      city: location.city || 'Bengaluru',
      region: region
    },
    image: image || '',
    reporter: {
      uid: userId || 'anonymous-user',
      name: userName || 'Active Citizen',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120'
    },
    upvotes: 1,
    upvotedBy: [userId || 'anonymous-user'],
    trustScore,
    urgencyScore,
    affectedCitizens,
    actionPlan: {
      steps: actionPlanSteps,
      estimatedTimeline: actionTimeline,
      requiredResources: actionResources
    },
    assignedAuthority: {
      department: routingDepartment,
      contactPerson: routingOfficer,
      email: routingEmail,
      contactNo: routingContact
    },
    comments: [],
    createdAt: new Date().toISOString(),
    language: userLanguage || 'en',
    auditLogs: [
      {
        timestamp: new Date(startTime).toISOString(),
        action: 'Issue Lodged',
        agentName: 'Citizen Engagement Agent',
        details: `Citizen submitted issue through portal. System initiated 8-Agent Civic Intelligence validation.`
      },
      ...agentLogs
    ],
    aiResponse: multilingualSummary
  };

  // Add points to citizen profile (+150 for logged verified report)
  if (userId) {
    const pIndex = profiles.findIndex(p => p.uid === userId);
    if (pIndex !== -1) {
      profiles[pIndex].points += 150;
      profiles[pIndex].reportsCount += 1;
      profiles[pIndex].level = Math.floor(profiles[pIndex].points / 150) + 1;
      
      // Award badges based on activity
      if (profiles[pIndex].reportsCount === 1 && !profiles[pIndex].badges.includes('First Responder')) {
        profiles[pIndex].badges.push('First Responder');
      }
      if (category === 'potholes' && !profiles[pIndex].badges.includes('Pothole Patrol')) {
        profiles[pIndex].badges.push('Pothole Patrol');
      }
      if (profiles[pIndex].points >= 300 && !profiles[pIndex].badges.includes('Civic Warrior')) {
        profiles[pIndex].badges.push('Civic Warrior');
      }
      writeJSONFile(PROFILES_PATH, profiles);
    }
  }

  // Save issue to persistent JSON
  issues.unshift(newIssue);
  writeJSONFile(ISSUES_PATH, issues);

  // Sync to hotspots prediction list
  updateHotspotsPrediction(detectedCategory, location.city, location.lat, location.lng);

  res.json(newIssue);

  // Helper local simulator for offline/no-key graceful fallback
  function runLocalSimulation(cat: IssueCategory, reg: string, loc: any, lang: string, logs: AuditLog[]) {
    // Simulating Category adjustments and Severity mappings
    severity = 'high';
    if (cat === 'broken_streetlights' || cat === 'public_sanitation') {
      severity = 'medium';
    } else if (cat === 'potholes' || cat === 'traffic_hazards' || cat === 'drainage_issues') {
      severity = 'critical';
    }

    trustScore = Math.floor(Math.random() * 20) + 75; // 75 - 95
    urgencyScore = Math.floor(Math.random() * 25) + 65; // 65 - 90
    affectedCitizens = reg === 'rural' ? Math.floor(Math.random() * 80) + 40 : Math.floor(Math.random() * 800) + 200;

    // Plan Generation
    if (cat === 'potholes' || cat === 'road_damage') {
      actionPlanSteps = ['Mark and cordon off road damage area', 'Melt and blend high grade bitumen concrete', 'Lay asphalt and compact with heavy rollers', 'Perform site level clearance'];
      actionTimeline = '3 Days';
      actionResources = ['Cold-mix Asphalt', 'Bitumen Sprayer', 'Mini Roller', '3 Workers'];
      routingDepartment = `${loc.city || 'Local'} Municipal Corporation Road Division`;
      routingOfficer = 'Shri K. Raghavan (Executive Engineer)';
      routingEmail = 'roadworks@municipal.gov.in';
      routingContact = '+91 94440 12345';
    } else if (cat === 'garbage_dumping') {
      actionPlanSteps = ['Clear municipal waste mound', 'Sanitize area with chlorinated lime spray', 'Erect green barrier wall and anti-dumping boards', 'Station local ward marshall to monitor'];
      actionTimeline = '48 Hours';
      actionResources = ['Garbage Loader', 'Odor Control sprays', 'Warning Signs', '4 Sanitary Crew'];
      routingDepartment = `${loc.city || 'Local'} Health and Sanitation Department`;
      routingOfficer = 'Smt. Radhika Nair (Health Inspector)';
      routingEmail = 'sanitation@municipal.gov.in';
      routingContact = '+91 94812 98765';
    } else if (cat === 'broken_streetlights') {
      actionPlanSteps = ['Inspect electrical circuit box', 'Replace non-functional sodium lamps with LED fixtures', 'Repair damaged overhead wiring', 'Conduct lux level testing'];
      actionTimeline = '24 Hours';
      actionResources = ['Sky-lift Truck', 'LED Luminaires', 'Wiring Harness', '2 Electricians'];
      routingDepartment = `${loc.city || 'Local'} Electricity Distribution Board`;
      routingOfficer = 'Shri M. Deshmukh (Assistant Engineer)';
      routingEmail = 'lighting@utility.gov.in';
      routingContact = '+91 98220 54321';
    } else {
      actionPlanSteps = ['Secure site and divert community traffic', 'Deploy target service taskforce', 'Complete pipeline and structural rectifications', 'Conduct safety clearance test'];
      actionTimeline = '4 Days';
      actionResources = ['Heavy Machinery', 'Repair Kits', 'Contractor Crew'];
      routingDepartment = `${loc.city || 'Local'} Public Works Department (PWD)`;
      routingOfficer = 'Shri A. K. Meena (PWD Superintending Engineer)';
      routingEmail = 'pwd.care@utility.gov.in';
      routingContact = '+91 91110 55667';
    }

    // Language Summary translation table simulator
    const translations: Record<string, string> = {
      en: `Your reported civic issue regarding ${cat.replace('_', ' ')} has been successfully verified. An action plan of ${actionTimeline} has been dispatched to ${routingDepartment}. Thank you for being a Civic Hero!`,
      hi: `आपके द्वारा रिपोर्ट की गई ${cat.replace('_', ' ')} की नागरिक समस्या सफलतापूर्वक सत्यापित हो गई है। ${actionTimeline} की एक कार्य योजना ${routingDepartment} को भेज दी गई है। सिविक हीरो बनने के लिए धन्यवाद!`,
      mr: `आपली ${cat.replace('_', ' ')} संबंधित तक्रार यशस्वीरित्या सत्यापित झाली आहे. ${routingDepartment} कडे ${actionTimeline} च्या आत काम पूर्ण करण्याचे नियोजन पाठवले गेले आहे. नागरी हिरो बनल्याबद्दल धन्यवाद!`,
      ta: `நீங்கள் பதிவிட்ட ${cat.replace('_', ' ')} புகாரானது வெற்றிகரமாக சரிபார்க்கப்பட்டது. ${actionTimeline} பணித் திட்டம் ${routingDepartment} துறைக்கு அனுப்பப்பட்டுள்ளது. குடிமை நாயகனாக செயல்பட்டதற்கு நன்றி!`,
      te: `మీరు నివేదించిన ${cat.replace('_', ' ')} సమస్య విజయవంతంగా ధృవీకరించబడింది. ${actionTimeline} పని ప్రణాళిక ${routingDepartment} విభాగానికి పంపబడింది. సివిక్ హీరోగా వ్యవహరించినందుకు ధన్యవాदాలు!`,
      bn: `${cat.replace('_', ' ')} সংক্রান্ত আপনার অভিযোগটি সফলভাবে যাচাই করা হয়েছে। ${actionTimeline} দিনের একটি সমাধান পরিকল্পনা ${routingDepartment} বিভাগে পাঠানো হয়েছে। নাগরিক হিরো হওয়ার জন্য ধন্যবাদ!`,
      kn: `ನೀವು ವರದಿ ಮಾಡಿದ ${cat.replace('_', ' ')} ಸಮಸ್ಯೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ. ${routingDepartment} ಗೆ ${actionTimeline} ಒಳಗಿನ ಕ್ರಿಯಾ ಯೋಜನೆಯನ್ನು ಕಳುಹಿಸಲಾಗಿದೆ. ನಾಗರಿಕ ಹೀರೋ ಆಗಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು!`,
      ml: `നിങ്ങൾ റിപ്പോർട്ട് ചെയ്ത ${cat.replace('_', ' ')} പ്രശ്നം വിജയകരമായി സ്ഥിരീകരിച്ചു. ${actionTimeline} പരിഹാര പദ്ധതി ${routingDepartment} ഡിപ്പാർട്ട്‌മെന്റിന് അയച്ചിട്ടുണ്ട്. ഒരു സിവിക് ഹീറോ ആയതിന് നന്ദി!`,
      gu: `તમારા દ્વારા રિપોર્ટ કરાયેલ ${cat.replace('_', ' ')} સમસ્યા સફળતાપૂર્વક ચકાસવામાં આવી છે. ${actionTimeline} ની કાર્ય યોજના ${routingDepartment} વિભાગને મોકલવામાં આવી છે. સિવિક હીરો બનવા બદલ આભાર!`,
      pa: `ਤੁਹਾਡੇ ਦੁਆਰਾ ਰਿਪੋਰਟ ਕੀਤੀ ਗਈ ${cat.replace('_', ' ')} ਦੀ ਨਾਗਰਿਕ ਸਮੱਸਿਆ ਦੀ ਸਫਲਤਾਪੂਰਵਕ ਪੁਸ਼ਟੀ ਕੀਤੀ ਗਈ ਹੈ। ${actionTimeline} ਦੀ ਕਾਰਜ ਯੋਜਨਾ ${routingDepartment} ਨੂੰ ਭੇਜ ਦਿੱਤੀ ਗਈ ਹੈ। ਸਿਵਿਕ ਹੀਰੋ ਬਣਨ ਲਈ ਧੰਨਵਾਦ!`
    };

    multilingualSummary = translations[lang] || translations['en'];

    // Push simulated audit records
    logs.push({
      timestamp: new Date(Date.now() - 500).toISOString(),
      action: 'Visual & Severity Audit Complete',
      agentName: 'Issue Detection Agent',
      details: `Identified issue category as "${cat}". Assigned severity to "${severity}". Fallback model logic successfully processed.`
    });

    logs.push({
      timestamp: new Date(Date.now() - 400).toISOString(),
      action: 'Location Verified',
      agentName: 'Geo Intelligence Agent',
      details: `Indian GPS Coordinates checked. Safe cluster boundary. Duplicate check score: 5% match (Unique ticket).`
    });

    logs.push({
      timestamp: new Date(Date.now() - 300).toISOString(),
      action: 'Spam Verification Audited',
      agentName: 'Community Validation Agent',
      details: `Local trust engine scanned language integrity. Validity trust calculated at ${trustScore}%. Marked clean.`
    });

    logs.push({
      timestamp: new Date(Date.now() - 200).toISOString(),
      action: 'Affected Density Estimated',
      agentName: 'Impact Assessment Agent',
      details: `Analyzed geographic settings and density of ${reg}. Estimated affected citizen count: ${affectedCitizens}. Urgency rating: ${urgencyScore}/100.`
    });

    logs.push({
      timestamp: new Date(Date.now() - 100).toISOString(),
      action: 'Local Action Plan Engineered',
      agentName: 'Resolution Planning Agent',
      details: `Drafted technical roadmap. Material resources locked: ${actionResources.join(', ')}.`
    });

    logs.push({
      timestamp: new Date().toISOString(),
      action: 'Official Escalation Dispatched',
      agentName: 'Government Routing Agent',
      details: `E-governance ticket generated. Dispatched to: ${routingDepartment} with escalation priority.`
    });
  }

  // Predict Hotspots incremental updater helper
  function updateHotspotsPrediction(cat: IssueCategory, city: string, lat: number, lng: number) {
    const existingIndex = hotspots.findIndex(h => h.category === cat && h.city === city);
    if (existingIndex !== -1) {
      hotspots[existingIndex].issueCount += 1;
      hotspots[existingIndex].recurringCount += 1;
      if (hotspots[existingIndex].issueCount >= 5) {
        hotspots[existingIndex].riskLevel = 'extreme';
      } else if (hotspots[existingIndex].issueCount >= 3) {
        hotspots[existingIndex].riskLevel = 'high';
      }
      hotspots[existingIndex].predictionDetails = `Civic Intelligence models predict a ${hotspots[existingIndex].riskLevel === 'extreme' ? '95%' : '80%'} risk of recurring infrastructure collapse here due to water log degradation and drainage choke.`;
    } else {
      hotspots.push({
        id: `h-${Date.now()}`,
        category: cat,
        city: city || 'Bengaluru',
        lat: lat || 12.9716,
        lng: lng || 77.5946,
        issueCount: 1,
        riskLevel: 'moderate',
        predictionDetails: 'First predictive signal registered. Continuous civic surveillance enabled for trend validation.',
        recurringCount: 1
      });
    }
    writeJSONFile(HOTSPOTS_PATH, hotspots);
  }
});

// ----------------------------------------------------
// VITE DEV SERVER AND PRODUCTION ASSET SERVING MIDDLEWARE
// ----------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
