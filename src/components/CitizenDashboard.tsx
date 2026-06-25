import React, { useState } from 'react';
import { CivicIssue, CitizenProfile, Language, IssueCategory } from '../types';
import { CATEGORY_DETAILS, SEVERITY_COLORS, STATUS_LABELS, TRANSLATIONS } from '../utils';
import { ThumbsUp, MapPin, Eye, AlertCircle, Calendar, Trophy, ChevronRight, MessageSquare, ShieldCheck, Flame } from 'lucide-react';

interface CitizenDashboardProps {
  issues: CivicIssue[];
  profile: CitizenProfile;
  currentLang: Language;
  onUpvote: (issueId: string) => void;
  onSelectIssue: (issue: CivicIssue) => void;
  onLaunchReporting: () => void;
}

export default function CitizenDashboard({
  issues,
  profile,
  currentLang,
  onUpvote,
  onSelectIssue,
  onLaunchReporting
}: CitizenDashboardProps) {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterRegion, setFilterRegion] = useState<string>('all');
  const [filterCity, setFilterCity] = useState<string>('all');

  const t = (key: string) => TRANSLATIONS[key]?.[currentLang] || TRANSLATIONS[key]?.['en'] || key;

  // Gather unique cities for filters
  const cities = Array.from(new Set(issues.map(i => i.location.city)));

  // Filter logic
  const filteredIssues = issues.filter(issue => {
    const matchCat = filterCategory === 'all' || issue.category === filterCategory;
    const matchReg = filterRegion === 'all' || issue.location.region === filterRegion;
    const matchCity = filterCity === 'all' || issue.location.city === filterCity;
    return matchCat && matchReg && matchCity;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-[#09090b] text-white p-6 sm:p-8 border border-zinc-800/80 shadow-xl">
        <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-12 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 transform -translate-x-12 translate-y-12 w-64 h-64 rounded-full bg-emerald-500/5 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
            🇮🇳 India Hyperlocal Initiative
          </span>
          <h1 className="font-sans font-extrabold text-2xl sm:text-4xl tracking-tight leading-tight">
            {t('welcome_msg')}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed font-sans font-medium">
            Report local breakdowns like potholes, water leaks, or streetlight failures. Our 8 specialized AI Municipal Agents verify, route, and escalate issues to authorities instantly.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={onLaunchReporting}
              className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#09090b] text-sm font-extrabold shadow-lg shadow-emerald-500/10 transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              {t('report_button')}
            </button>
            <div className="flex items-center space-x-2 bg-zinc-900/60 border border-zinc-800/80 rounded-xl px-4 py-2 text-xs font-medium backdrop-blur-sm text-zinc-300">
              <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
              <span>Streak: <strong className="text-orange-300 font-mono">5 Days Active</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Layout: Main Left Content + Sidebar Right Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Feed Section (Col Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-sans font-extrabold text-xl text-zinc-100">
                {t('active_issues')}
              </h2>
              <p className="text-xs font-medium text-zinc-400 mt-1">
                Showing {filteredIssues.length} active tickets verified across your area.
              </p>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-2.5 py-1.5 border border-zinc-800 bg-zinc-900 text-xs font-semibold rounded-lg text-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="all">All Categories</option>
                {Object.keys(CATEGORY_DETAILS).map(cat => (
                  <option key={cat} value={cat}>
                    {CATEGORY_DETAILS[cat as IssueCategory].label}
                  </option>
                ))}
              </select>

              <select
                value={filterRegion}
                onChange={(e) => setFilterRegion(e.target.value)}
                className="px-2.5 py-1.5 border border-zinc-800 bg-zinc-900 text-xs font-semibold rounded-lg text-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="all">All Regions</option>
                <option value="urban">Urban</option>
                <option value="semi-urban">Semi-Urban</option>
                <option value="rural">Rural</option>
              </select>

              <select
                value={filterCity}
                onChange={(e) => setFilterCity(e.target.value)}
                className="px-2.5 py-1.5 border border-zinc-800 bg-zinc-900 text-xs font-semibold rounded-lg text-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="all">All Cities</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Issue Cards */}
          {filteredIssues.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-4 border border-dashed border-zinc-850 rounded-2xl bg-zinc-900/10 text-center">
              <ShieldCheck className="w-12 h-12 text-emerald-500 mb-3" />
              <p className="font-sans font-bold text-zinc-200 text-base">
                {t('empty_issues')}
              </p>
              <button
                onClick={onLaunchReporting}
                className="mt-4 text-xs font-bold text-emerald-400 hover:text-emerald-300 cursor-pointer"
              >
                File the first report now &rarr;
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredIssues.map(issue => {
                const catInfo = CATEGORY_DETAILS[issue.category];
                const statusInfo = STATUS_LABELS[issue.status];
                const isUpvoted = issue.upvotedBy.includes(profile.uid);

                return (
                  <div
                    key={issue.id}
                    className="group bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all duration-200 relative overflow-hidden"
                  >
                    {/* Severity Border Tag */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-zinc-700 group-hover:bg-emerald-500/80 transition-colors" />

                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${catInfo.color}`}>
                            {catInfo.labelInLang[currentLang] || catInfo.label}
                          </span>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold border ${SEVERITY_COLORS[issue.severity]}`}>
                            {issue.severity.toUpperCase()}
                          </span>
                        </div>
                        <h3 className="font-sans font-extrabold text-base text-zinc-100 leading-snug group-hover:text-emerald-400 transition-colors">
                          {issue.title}
                        </h3>
                        <p className="font-sans text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                          {issue.description}
                        </p>
                      </div>

                      {/* Right Hand Side Image Preview / Status tag */}
                      <div className="flex flex-row sm:flex-col items-end gap-2 shrink-0">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${statusInfo.color}`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse" />
                          {statusInfo.labelInLang[currentLang] || statusInfo.label}
                        </span>
                        {issue.image && (
                          <img
                            referrerPolicy="no-referrer"
                            src={issue.image}
                            alt="Preview"
                            className="w-16 h-12 rounded-lg object-cover border border-zinc-800 shadow-sm"
                          />
                        )}
                      </div>
                    </div>

                    {/* Geolocation Details */}
                    <div className="flex flex-wrap items-center gap-y-2 gap-x-4 border-t border-b border-zinc-800/60 py-2.5 mb-4 text-[11px] text-zinc-400 font-medium">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="truncate max-w-[200px] sm:max-w-xs">{issue.location.address}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-zinc-200 font-bold">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{t('trust_score_label')}: {issue.trustScore}%</span>
                      </div>
                    </div>

                    {/* Action Footers */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {/* Upvote Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onUpvote(issue.id);
                          }}
                          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                            isUpvoted
                              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                              : 'bg-zinc-900 border-zinc-850 text-zinc-300 hover:bg-zinc-800/80 hover:text-zinc-100'
                          }`}
                        >
                          <ThumbsUp className={`w-3.5 h-3.5 ${isUpvoted ? 'fill-current' : ''}`} />
                          <span>Upvote ({issue.upvotes})</span>
                        </button>

                        <div className="text-[11px] font-semibold text-zinc-400 flex items-center space-x-1">
                          <MessageSquare className="w-3.5 h-3.5 text-zinc-500" />
                          <span>Comments ({issue.comments.length})</span>
                        </div>
                      </div>

                      {/* View Details Timeline Link */}
                      <button
                        onClick={() => onSelectIssue(issue)}
                        className="flex items-center space-x-1 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                      >
                        <span>View Agent Audit Timeline</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sidebar Gamification and Statistics Panel (Col Span 1) */}
        <div className="space-y-6">
          {/* Hero Profile Status */}
          <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-sans font-extrabold text-zinc-100 text-base">
                Your Civic Badges
              </h3>
              <Trophy className="w-5 h-5 text-yellow-500" />
            </div>

            <div className="space-y-3">
              {profile.badges.map((badge, idx) => (
                <div key={idx} className="flex items-center space-x-3 bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/80 shadow-sm">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-900 text-yellow-500 font-bold">
                    🎖️
                  </div>
                  <div className="leading-tight">
                    <span className="text-xs font-extrabold text-zinc-200 block">
                      {badge}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-medium">
                      Unlocked on Verified Status
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Level up Progress */}
            <div className="mt-5 border-t border-zinc-800/80 pt-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-zinc-300">
                <span>Next Rank Progress</span>
                <span className="font-mono">{profile.points % 150} / 150 pts</span>
              </div>
              <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${((profile.points % 150) / 150) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Real-time Agent Stats Summary Card */}
          <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <h3 className="font-sans font-extrabold text-zinc-200 text-sm flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-emerald-400" />
              <span>Multi-Agent System Health</span>
            </h3>

            <div className="space-y-2.5">
              {[
                { name: 'Issue Detection', type: 'Computer Vision', status: 'Active' },
                { name: 'Geo Intelligence', type: 'Duplicate clustering', status: 'Active' },
                { name: 'Community Validation', type: 'Authenticity & Spam Filter', status: 'Active' },
                { name: 'Impact Assessment', type: 'Density Forecasting', status: 'Active' },
                { name: 'Resolution Planner', type: 'Local Resource Allocation', status: 'Active' },
                { name: 'Government Routing', type: 'Legal Jurisdiction Mapping', status: 'Active' }
              ].map((agent, i) => (
                <div key={i} className="flex items-center justify-between text-xs border-b border-zinc-800/60 pb-2">
                  <div>
                    <span className="font-bold text-zinc-200 block">{agent.name}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">{agent.type}</span>
                  </div>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">
                    {agent.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
