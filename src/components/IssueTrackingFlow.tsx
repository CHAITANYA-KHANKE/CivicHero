import React, { useState } from 'react';
import { CivicIssue, Language, Comment } from '../types';
import { CATEGORY_DETAILS, STATUS_LABELS, TRANSLATIONS } from '../utils';
import { MapPin, ShieldCheck, Clock, MessageSquare, Send, Calendar, CheckSquare } from 'lucide-react';

interface IssueTrackingFlowProps {
  issue: CivicIssue;
  currentLang: Language;
  onClose: () => void;
  onPostComment: (issueId: string, text: string) => void;
}

export default function IssueTrackingFlow({
  issue,
  currentLang,
  onClose,
  onPostComment
}: IssueTrackingFlowProps) {
  const [commentText, setCommentText] = useState<string>('');

  const t = (key: string) => TRANSLATIONS[key]?.[currentLang] || TRANSLATIONS[key]?.['en'] || key;

  const catInfo = CATEGORY_DETAILS[issue.category];

  // Standard progressive timeline steps
  const timelineStages = [
    { key: 'reported', label: 'Reported', desc: 'Citizen registered the hyperlocal complaint.' },
    { key: 'agent_verified', label: 'Agent Verified', desc: 'Neural vision & duplicate checks completed.' },
    { key: 'community_audited', label: 'Community Endorsed', desc: 'Citizen endorsement index verified.' },
    { key: 'authority_dispatched', label: 'Action Initiated', desc: 'Work order assigned and escalated.' },
    { key: 'resolved', label: 'Resolved & Closed', desc: 'Repairs finished and inspected on-site.' }
  ];

  // Determine active stage index
  const activeIndex = timelineStages.findIndex(s => s.key === issue.status);

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onPostComment(issue.id, commentText);
    setCommentText('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transform transition-all animate-scale-in flex flex-col md:flex-row h-[90vh]">
        
        {/* Left Side: Issue Details & Timeline (Flex-1) */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6 border-b md:border-b-0 md:border-r border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <span className={`inline-flex px-2.5 py-0.5 rounded-md text-[10px] font-bold border uppercase tracking-wider ${catInfo.color}`}>
              {catInfo.labelInLang[currentLang] || catInfo.label}
            </span>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 dark:text-slate-400 dark:hover:text-white font-bold text-sm bg-slate-100 dark:bg-slate-800 p-2 rounded-lg"
            >
              ✕ Close
            </button>
          </div>

          <div className="space-y-2">
            <h3 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white">
              {issue.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans font-medium">
              {issue.description}
            </p>
          </div>

          {issue.image && (
            <img
              src={issue.image}
              alt="Issue evidence"
              className="w-full h-48 object-cover rounded-xl border border-slate-150 dark:border-slate-800 shadow-sm"
            />
          )}

          {/* Core progressive visual stages timeline */}
          <div className="space-y-4 pt-2">
            <h4 className="text-xs font-extrabold text-slate-900 dark:text-white tracking-wider uppercase">
              Progressive Civic Tracking Timeline
            </h4>
            <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-slate-150 dark:before:bg-slate-800">
              {timelineStages.map((stage, idx) => {
                const isPassed = idx <= activeIndex;
                const isCurrent = idx === activeIndex;

                return (
                  <div key={stage.key} className="relative">
                    {/* Circle Indicator */}
                    <div className={`absolute -left-[22px] top-1 w-3.5 h-3.5 rounded-full border-2 transition-all ${
                      isCurrent
                        ? 'bg-indigo-600 border-indigo-600 scale-125 shadow-md shadow-indigo-200'
                        : isPassed
                        ? 'bg-indigo-600 border-indigo-600'
                        : 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800'
                    }`} />

                    <div className="leading-tight pl-2">
                      <span className={`text-xs font-extrabold block ${
                        isCurrent
                          ? 'text-indigo-600 dark:text-indigo-400'
                          : isPassed
                          ? 'text-slate-800 dark:text-slate-200'
                          : 'text-slate-400'
                      }`}>
                        {stage.label}
                      </span>
                      <span className="text-[10px] text-slate-400 block mt-0.5 font-medium">
                        {stage.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Response Output Panel */}
          {issue.aiResponse && (
            <div className="bg-indigo-50/50 dark:bg-slate-950 border border-indigo-100 dark:border-slate-800/80 p-4 rounded-xl space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500 font-mono block">
                Multilingual AI Summary Response
              </span>
              <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                {issue.aiResponse}
              </p>
            </div>
          )}
        </div>

        {/* Right Side: Multi-Agent Audit Logs & Live Comments (Flex-1) */}
        <div className="flex-1 flex flex-col h-full bg-slate-50 dark:bg-slate-900/40">
          
          {/* Top Panel: Agent Audit Logs */}
          <div className="p-5 border-b border-slate-150 dark:border-slate-800 flex-1 overflow-y-auto space-y-4">
            <h4 className="text-xs font-extrabold text-slate-900 dark:text-white tracking-wider uppercase flex items-center space-x-1.5">
              <ShieldCheck className="w-4.5 h-4.5 text-indigo-500" />
              <span>Multi-Agent Audit Records</span>
            </h4>

            <div className="space-y-3">
              {issue.auditLogs.map((log, lIdx) => (
                <div key={lIdx} className="bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/60 rounded-xl p-3 shadow-sm leading-relaxed text-[11px]">
                  <div className="flex items-center justify-between mb-1 text-[10px] font-bold text-slate-400 dark:text-slate-500">
                    <span className="text-indigo-600 dark:text-indigo-400 font-mono">{log.agentName}</span>
                    <span className="flex items-center space-x-0.5 font-normal font-mono">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                    </span>
                  </div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block">
                    {log.action}
                  </span>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                    {log.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Panel: Community Comments discussion board */}
          <div className="h-64 flex flex-col p-5 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-850">
            <div className="flex items-center justify-between mb-3 text-xs font-bold text-slate-800 dark:text-white">
              <span className="flex items-center space-x-1">
                <MessageSquare className="w-4 h-4 text-indigo-500" />
                <span>Community Discussion</span>
              </span>
              <span className="font-mono text-slate-400">{issue.comments.length} Comments</span>
            </div>

            {/* Comments List */}
            <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 text-xs">
              {issue.comments.length === 0 ? (
                <p className="text-[11px] text-slate-400 text-center py-6 font-medium">
                  No community comments filed yet. Support this issue with verified details.
                </p>
              ) : (
                issue.comments.map(c => (
                  <div key={c.id} className="leading-tight space-y-0.5">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
                      <span>{c.userName}</span>
                      <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 font-medium bg-slate-50 dark:bg-slate-900 p-2 rounded-lg">
                      {c.text}
                    </p>
                  </div>
                ))
              )}
            </div>

            {/* Comment input form */}
            <form onSubmit={handleSendComment} className="mt-3.5 flex items-center space-x-2 shrink-0">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Share verified details or volunteer on resolution..."
                className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-medium dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="p-2.5 bg-indigo-600 text-white hover:bg-indigo-500 rounded-xl transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
