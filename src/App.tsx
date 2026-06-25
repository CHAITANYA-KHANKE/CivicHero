import React, { useState, useEffect } from 'react';
import { Language, CivicIssue, CitizenProfile, Hotspot, FontSize } from './types';
import Navbar from './components/Navbar';
import CitizenDashboard from './components/CitizenDashboard';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import Leaderboard from './components/Leaderboard';
import AdminDashboard from './components/AdminDashboard';
import IssueReportingFlow from './components/IssueReportingFlow';
import IssueTrackingFlow from './components/IssueTrackingFlow';
import { TRANSLATIONS } from './utils';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<string>('citizen');
  const [fontSize, setFontSize] = useState<FontSize>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('civichero-font-size') as FontSize) || 'base';
    }
    return 'base';
  });
  const [issues, setIssues] = useState<CivicIssue[]>([]);
  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [profiles, setProfiles] = useState<CitizenProfile[]>([]);
  const [profile, setProfile] = useState<CitizenProfile>({
    uid: 'user-anil',
    name: 'Anil Kumar',
    email: 'anil.kumar@gmail.com',
    points: 380,
    level: 3,
    reportsCount: 5,
    verifiedReportsCount: 4,
    badges: ['Pothole Patrol', 'First Responder', 'Civic Warrior'],
    languagePreference: 'en'
  });

  const [selectedIssue, setSelectedIssue] = useState<CivicIssue | null>(null);
  const [isReportingOpen, setIsReportingOpen] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('font-size-sm', 'font-size-base', 'font-size-lg', 'font-size-xl');
    root.classList.add(`font-size-${fontSize}`);
    localStorage.setItem('civichero-font-size', fontSize);
  }, [fontSize]);

  const t = (key: string) => TRANSLATIONS[key]?.[currentLang] || TRANSLATIONS[key]?.['en'] || key;

  // ----------------------------------------------------
  // BACKEND API SYNC HANDLERS
  // ----------------------------------------------------

  const fetchDatabaseState = async () => {
    setIsRefreshing(true);
    try {
      // 1. Fetch Issues
      const issuesRes = await fetch('/api/issues');
      if (issuesRes.ok) {
        const issuesData = await issuesRes.json();
        setIssues(issuesData);
      }

      // 2. Fetch Hotspots
      const hotspotsRes = await fetch('/api/hotspots');
      if (hotspotsRes.ok) {
        const hotspotsData = await hotspotsRes.json();
        setHotspots(hotspotsData);
      }

      // 3. Fetch Leaderboard profiles
      const leaderboardRes = await fetch('/api/leaderboard');
      if (leaderboardRes.ok) {
        const leaderboardData = await leaderboardRes.json();
        setProfiles(leaderboardData);

        // Sync local active profile with server record if found
        const myServerProf = leaderboardData.find((p: CitizenProfile) => p.uid === profile.uid);
        if (myServerProf) {
          setProfile(myServerProf);
          if (myServerProf.languagePreference) {
            setCurrentLang(myServerProf.languagePreference);
          }
        }
      }
    } catch (err) {
      console.error('Error syncing with backend server, using offline fallback profiles:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDatabaseState();
  }, []);

  // Update language settings on server
  const handleLangChange = async (lang: Language) => {
    setCurrentLang(lang);
    try {
      const response = await fetch('/api/profile/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          uid: profile.uid,
          languagePreference: lang
        })
      });
      if (response.ok) {
        const updatedProf = await response.json();
        setProfile(updatedProf);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Upvote an Issue
  const handleUpvote = async (issueId: string) => {
    try {
      const response = await fetch(`/api/issues/${issueId}/upvote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: profile.uid })
      });
      if (response.ok) {
        const updatedIssue = await response.json();
        // Update issues local state array
        setIssues(prev => prev.map(i => i.id === issueId ? updatedIssue : i));
        // Also update details modal if currently open
        if (selectedIssue && selectedIssue.id === issueId) {
          setSelectedIssue(updatedIssue);
        }
        // Sync profiles to capture updated reputation points
        fetchDatabaseState();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Submit new issue & trigger multi-agent pipeline
  const handleReportSubmit = async (data: {
    title: string;
    description: string;
    category: any;
    location: any;
    image: string;
  }) => {
    try {
      const response = await fetch('/api/issues/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: data.title,
          description: data.description,
          category: data.category,
          location: data.location,
          image: data.image,
          userId: profile.uid,
          userName: profile.name,
          userLanguage: currentLang
        })
      });

      if (response.ok) {
        // Sync everything immediately
        await fetchDatabaseState();
      }
    } catch (err) {
      console.error('Failed to trigger backend agent pipeline:', err);
    }
  };

  // Authority Action: Update status timeline
  const handleStatusUpdate = (issueId: string, status: any) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        const updated: CivicIssue = {
          ...issue,
          status,
          auditLogs: [
            ...issue.auditLogs,
            {
              timestamp: new Date().toISOString(),
              action: `Workflow State Advanced`,
              agentName: 'Government Routing Agent',
              details: `Municipal dispatcher changed ticket state to "${status.toUpperCase()}"`
            }
          ]
        };
        return updated;
      }
      return issue;
    }));
  };

  // Authority Action: Resolve complaint
  const handleResolveIssue = async (issueId: string, notes: string) => {
    try {
      const response = await fetch(`/api/issues/${issueId}/resolve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resolvedBy: 'PMC Officer', notes })
      });
      if (response.ok) {
        // Synchronize and update local states
        await fetchDatabaseState();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Post Discussion Comment
  const handlePostComment = (issueId: string, text: string) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        const newComment = {
          id: `c-${Date.now()}`,
          userName: profile.name,
          text,
          createdAt: new Date().toISOString()
        };
        const updatedIssue = {
          ...issue,
          comments: [...issue.comments, newComment]
        };
        if (selectedIssue && selectedIssue.id === issueId) {
          setSelectedIssue(updatedIssue);
        }
        return updatedIssue;
      }
      return issue;
    }));
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col font-sans pb-12">
      
      {/* Global Multilingual Navigation Bar */}
      <Navbar
        currentLang={currentLang}
        onLangChange={handleLangChange}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        onRefresh={fetchDatabaseState}
        isRefreshing={isRefreshing}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
      />

      {/* Main Body Stage Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex-grow w-full">
        {activeTab === 'citizen' && (
          <CitizenDashboard
            issues={issues}
            profile={profile}
            currentLang={currentLang}
            onUpvote={handleUpvote}
            onSelectIssue={(issue) => setSelectedIssue(issue)}
            onLaunchReporting={() => setIsReportingOpen(true)}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsDashboard
            issues={issues}
            hotspots={hotspots}
            currentLang={currentLang}
          />
        )}

        {activeTab === 'leaderboard' && (
          <Leaderboard
            profiles={profiles}
            currentLang={currentLang}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard
            issues={issues}
            currentLang={currentLang}
            onResolveIssue={handleResolveIssue}
            onUpdateStatus={handleStatusUpdate}
          />
        )}
      </main>

      {/* FOOTER */}
      <footer className="mt-12 text-center text-[10px] text-zinc-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 border-t border-zinc-800/80 pt-6">
          <span>CIVICHERO PLATFORM &bull; DESIGNED FOR GOVT JURISDICTIONS &bull; DIGITAL INDIA METROPOLITAN INDEX</span>
        </div>
      </footer>

      {/* Modal: New Issue reporting multi-step flow */}
      {isReportingOpen && (
        <IssueReportingFlow
          currentLang={currentLang}
          userId={profile.uid}
          userName={profile.name}
          onClose={() => setIsReportingOpen(false)}
          onSubmit={handleReportSubmit}
        />
      )}

      {/* Modal: Multi-Agent progressive Tracking Audit & Timeline */}
      {selectedIssue && (
        <IssueTrackingFlow
          issue={selectedIssue}
          currentLang={currentLang}
          onClose={() => setSelectedIssue(null)}
          onPostComment={handlePostComment}
        />
      )}
    </div>
  );
}
