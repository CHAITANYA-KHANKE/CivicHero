import React, { useState } from 'react';
import { CivicIssue, Hotspot, Language, IssueCategory } from '../types';
import { CATEGORY_DETAILS, TRANSLATIONS } from '../utils';
import { AlertTriangle, Map, HelpCircle, TrendingUp, Users, Activity, BarChart2 } from 'lucide-react';
import InteractiveMap from './InteractiveMap';

interface AnalyticsDashboardProps {
  issues: CivicIssue[];
  hotspots: Hotspot[];
  currentLang: Language;
}

export default function AnalyticsDashboard({ issues, hotspots, currentLang }: AnalyticsDashboardProps) {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(hotspots[0] || null);
  const [selectedIssue, setSelectedIssue] = useState<CivicIssue | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>('All');

  const t = (key: string) => TRANSLATIONS[key]?.[currentLang] || TRANSLATIONS[key]?.['en'] || key;

  // Aggregate Category Stats
  const categoryCounts: Record<string, number> = {};
  issues.forEach(issue => {
    categoryCounts[issue.category] = (categoryCounts[issue.category] || 0) + 1;
  });

  const totalIssues = issues.length;

  // Filter hotspots by city
  const filteredHotspots = selectedCity === 'All' 
    ? hotspots 
    : hotspots.filter(h => h.city.toLowerCase() === selectedCity.toLowerCase());

  // Aggregate Affected citizens count
  const totalAffected = issues.reduce((acc, issue) => acc + (issue.affectedCitizens || 0), 0);

  // High-priority (Critical / High severity) count
  const criticalCount = issues.filter(i => i.severity === 'critical' || i.severity === 'high').length;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Analytics Key Numbers Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-zinc-900/40 border border-zinc-800/80 p-5 rounded-2xl flex items-center space-x-4 shadow-sm">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <Activity className="w-6 h-6" />
          </div>
          <div className="leading-tight">
            <span className="text-[11px] font-bold uppercase text-zinc-500">Active Civic Tickets</span>
            <span className="text-2xl font-extrabold block text-zinc-100 font-mono mt-0.5">{totalIssues}</span>
          </div>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800/80 p-5 rounded-2xl flex items-center space-x-4 shadow-sm">
          <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="leading-tight">
            <span className="text-[11px] font-bold uppercase text-zinc-500">Critical / High Alert</span>
            <span className="text-2xl font-extrabold block text-zinc-100 font-mono mt-0.5">{criticalCount}</span>
          </div>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800/80 p-5 rounded-2xl flex items-center space-x-4 shadow-sm">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div className="leading-tight">
            <span className="text-[11px] font-bold uppercase text-zinc-500">Total Commuters Saved</span>
            <span className="text-2xl font-extrabold block text-zinc-100 font-mono mt-0.5">{totalAffected}</span>
          </div>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800/80 p-5 rounded-2xl flex items-center space-x-4 shadow-sm">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
            <TrendingUp className="w-6 h-6 animate-pulse" />
          </div>
          <div className="leading-tight">
            <span className="text-[11px] font-bold uppercase text-zinc-500">Predictive Hotspot Clusters</span>
            <span className="text-2xl font-extrabold block text-zinc-100 font-mono mt-0.5">{hotspots.length}</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Grid: Hyperlocal Heatmap Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Heatmap Visualizer Container (Col Span 2) */}
        <div className="lg:col-span-2 bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-sans font-extrabold text-zinc-200 text-base">
                Interactive Hyperlocal Risk Heatmap
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Visual coordinate tracking of municipal risk indicators. Red nodes imply repeat occurrence.
              </p>
            </div>

            {/* City Filter */}
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-zinc-500">City:</span>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-2.5 py-1.5 bg-zinc-950 border border-zinc-850 text-xs font-bold rounded-xl text-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="All">All Cities</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                {Array.from(new Set(issues.map(i => i.location.city)))
                  .filter(c => !['bengaluru', 'pune', 'mumbai', 'delhi'].includes(c.toLowerCase()))
                  .map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
              </select>
            </div>
          </div>

          {/* Interactive Vector Map Grid */}
          <InteractiveMap
            issues={issues}
            hotspots={hotspots}
            selectedCity={selectedCity === 'All' ? 'Bengaluru' : selectedCity}
            onSelectHotspot={(spot) => {
              setSelectedHotspot(spot);
              setSelectedIssue(null);
            }}
            onSelectIssue={(issue) => {
              setSelectedIssue(issue);
              setSelectedHotspot(null);
            }}
          />

          {/* Interactive details section for selected Hotspot or Issue */}
          {selectedHotspot && (
            <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl flex items-start space-x-4 animate-fade-in">
              <div className="p-2.5 bg-zinc-900 text-rose-400 border border-zinc-800 rounded-lg text-lg">
                🚨
              </div>
              <div className="leading-relaxed flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-zinc-200 block">
                    {CATEGORY_DETAILS[selectedHotspot.category]?.label || selectedHotspot.category} Hotspot ({selectedHotspot.city})
                  </span>
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold border ${
                    selectedHotspot.riskLevel === 'extreme'
                      ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  }`}>
                    RISK: {selectedHotspot.riskLevel.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 font-medium mt-1">
                  {selectedHotspot.predictionDetails}
                </p>
                <div className="mt-2.5 text-[10px] text-zinc-500 font-mono flex items-center space-x-4">
                  <span>Recurring Events Mapped: <strong className="text-zinc-300 font-bold">{selectedHotspot.recurringCount} Times</strong></span>
                  <span>Total Active Tickets: <strong className="text-zinc-300 font-bold">{selectedHotspot.issueCount} Reports</strong></span>
                </div>
              </div>
            </div>
          )}

          {selectedIssue && (
            <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl flex items-start space-x-4 animate-fade-in">
              <div className="p-2.5 bg-zinc-900 text-emerald-400 border border-zinc-800 rounded-lg text-lg font-bold">
                🎫
              </div>
              <div className="leading-relaxed flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-zinc-200 block">
                    {selectedIssue.title}
                  </span>
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold border ${
                    selectedIssue.severity === 'critical' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                  }`}>
                    {selectedIssue.severity.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 font-medium mt-1 line-clamp-2">
                  {selectedIssue.description}
                </p>
                <div className="mt-2.5 text-[10px] text-zinc-500 font-mono flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span>Category: <strong className="text-zinc-300 font-bold">{CATEGORY_DETAILS[selectedIssue.category]?.label || selectedIssue.category}</strong></span>
                  <span>Status: <strong className="text-emerald-400 font-bold">{selectedIssue.status.toUpperCase()}</strong></span>
                  <span>Upvotes: <strong className="text-zinc-300 font-bold">{selectedIssue.upvotes}</strong></span>
                  <span>Trust Index: <strong className="text-emerald-400 font-bold">{selectedIssue.trustScore}%</strong></span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Categories Distribution & Analytics breakdown */}
        <div className="space-y-6">
          <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-sans font-extrabold text-zinc-200 text-sm flex items-center space-x-2">
              <BarChart2 className="w-4 h-4 text-emerald-400" />
              <span>Category Distribution</span>
            </h3>

            {totalIssues === 0 ? (
              <p className="text-xs text-zinc-500">No active category statistics logged.</p>
            ) : (
              <div className="space-y-3 pt-2">
                {Object.keys(CATEGORY_DETAILS).map(catKey => {
                  const count = categoryCounts[catKey] || 0;
                  const percentage = totalIssues > 0 ? (count / totalIssues) * 100 : 0;
                  const catInfo = CATEGORY_DETAILS[catKey as IssueCategory];

                  return (
                    <div key={catKey} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-zinc-300">
                        <span>{catInfo.label}</span>
                        <span className="font-mono">{count} tickets ({Math.round(percentage)}%)</span>
                      </div>
                      <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* AI Predictive Insight Banner */}
          <div className="bg-gradient-to-br from-zinc-900 to-[#09090b] border border-zinc-850 text-zinc-300 p-5 rounded-2xl leading-relaxed space-y-3 shadow-lg">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block font-mono">
              Agent 8: Predictive Intelligence Output
            </span>
            <p className="text-xs font-medium leading-relaxed text-zinc-200">
              "Based on meteorological forecasts for West & South India, drainage bottlenecks are projected to trigger localized overflows within Pune and Bengaluru sub-zones. Community cleanups in Kothrud and Marathahalli Sector 4 are highly advised to avoid waterlogging before heavy monsoon cycles."
            </p>
            <div className="text-[10px] text-emerald-400 font-mono">
              Confidence Score: 89% AI Match
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
