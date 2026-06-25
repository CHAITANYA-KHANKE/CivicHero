import React from 'react';
import { CitizenProfile, Language } from '../types';
import { TRANSLATIONS } from '../utils';
import { Award, Trophy, Users, ShieldAlert, Sparkles, Heart } from 'lucide-react';

interface LeaderboardProps {
  profiles: CitizenProfile[];
  currentLang: Language;
}

export default function Leaderboard({ profiles, currentLang }: LeaderboardProps) {
  const t = (key: string) => TRANSLATIONS[key]?.[currentLang] || TRANSLATIONS[key]?.['en'] || key;

  // Sort profiles by points descending
  const sortedProfiles = [...profiles].sort((a, b) => b.points - a.points);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner introducing the reputation logic */}
      <div className="bg-gradient-to-br from-zinc-900 via-zinc-950 to-[#09090b] text-white rounded-2xl p-6 sm:p-8 border border-zinc-800/85 relative overflow-hidden">
        <div className="absolute top-0 right-0 transform translate-x-10 -translate-y-10 w-64 h-64 rounded-full bg-emerald-500/5 blur-2xl" />
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full px-3 py-1 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Citizen Reputation Engine v1.2</span>
          </div>
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-tight">
            Meet Our Hyperlocal Civic Heroes
          </h2>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed font-sans font-medium">
            Points are earned by logging verified community issues (+150 pts), having issues upvoted (+2 pts), or when municipalities resolve them successfully (+250 pts!).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Leaderboard Rankings List (Col Span 2) */}
        <div className="lg:col-span-2 bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800/60 pb-4">
            <h3 className="font-sans font-extrabold text-zinc-200 text-base flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-emerald-400" />
              <span>Active Citizen Leaderboard</span>
            </h3>
            <span className="text-xs font-semibold text-zinc-500">Monthly Standings</span>
          </div>

          <div className="space-y-3">
            {sortedProfiles.map((user, idx) => {
              const isTopThree = idx < 3;
              const placeIcons = ['🥇', '🥈', '🥉'];

              return (
                <div
                  key={user.uid}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border transition-all ${
                    isTopThree
                      ? 'bg-emerald-500/5 border-emerald-500/20'
                      : 'bg-zinc-950/40 border-zinc-850'
                  }`}
                >
                  <div className="flex items-center space-x-4 mb-3 sm:mb-0">
                    {/* Position Badge */}
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center font-mono font-extrabold text-sm text-zinc-400 bg-zinc-900">
                      {isTopThree ? placeIcons[idx] : idx + 1}
                    </div>

                    {/* Avatar simulation */}
                    <div className="w-10 h-10 rounded-full bg-zinc-900 text-emerald-400 border border-zinc-800 font-bold flex items-center justify-center font-sans">
                      {user.name.substring(0, 2).toUpperCase()}
                    </div>

                    {/* User level details */}
                    <div>
                      <span className="font-sans font-extrabold text-sm text-zinc-200 block">
                        {user.name}
                      </span>
                      <div className="flex items-center space-x-1.5 mt-0.5 text-[11px] text-zinc-500 font-semibold font-mono">
                        <span className="text-emerald-400">Level {user.level}</span>
                        <span>&bull;</span>
                        <span>{user.reportsCount} Reported</span>
                        <span>&bull;</span>
                        <span className="text-emerald-400 font-bold">{user.verifiedReportsCount} Resolved</span>
                      </div>
                    </div>
                  </div>

                  {/* Points Pill & Badges Summary */}
                  <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 border-zinc-800 pt-2 sm:pt-0">
                    <div className="flex flex-wrap gap-1">
                      {user.badges.slice(0, 2).map((badge, bIdx) => (
                        <span key={bIdx} className="inline-flex items-center px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800/60 text-[9px] font-bold">
                          🎖️ {badge}
                        </span>
                      ))}
                    </div>

                    <div className="bg-zinc-900 border border-zinc-800 text-emerald-400 font-mono text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-sm">
                      {user.points} pts
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reputation System Explainer & Incentives Panel (Col Span 1) */}
        <div className="space-y-6">
          <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-sans font-extrabold text-zinc-200 text-sm flex items-center space-x-2">
              <Award className="w-4 h-4 text-emerald-400" />
              <span>How to Earn Reputation</span>
            </h3>

            <div className="space-y-3.5 pt-2">
              {[
                { action: 'Report Valid Issue', pts: '+150', color: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/10' },
                { action: 'Community Verification Upvote', pts: '+2', color: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/10' },
                { action: 'Successful Issue Resolution', pts: '+250', color: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/10' },
                { action: 'Monsoon Cleanliness Patrol', pts: '+100', color: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/10' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs border-b border-zinc-800/60 pb-2.5">
                  <span className="font-bold text-zinc-300">{item.action}</span>
                  <span className={`px-2 py-0.5 rounded font-mono font-extrabold border ${item.color}`}>
                    {item.pts}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-sans font-extrabold text-zinc-200 text-sm flex items-center space-x-2">
              <Heart className="w-4 h-4 text-rose-500 animate-pulse" />
              <span>Civic Heroes Making Impact</span>
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-medium">
              Citizens aren't just filing complaints — they're establishing baseline hyperlocal datasets that save lives. Commuter safety, pothole avoidance, disease-vector prevention, and public infrastructure audits are completely built by civic volunteers like you.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
