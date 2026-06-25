import React, { useState } from 'react';
import { CivicIssue, Language } from '../types';
import { CATEGORY_DETAILS, SEVERITY_COLORS, STATUS_LABELS } from '../utils';
import { ShieldCheck, CheckSquare, AlertTriangle, Printer, Clock, FileText } from 'lucide-react';

interface AdminDashboardProps {
  issues: CivicIssue[];
  currentLang: Language;
  onResolveIssue: (issueId: string, notes: string) => void;
  onUpdateStatus: (issueId: string, status: any) => void;
}

export default function AdminDashboard({
  issues,
  currentLang,
  onResolveIssue,
  onUpdateStatus
}: AdminDashboardProps) {
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [resolutionNotes, setResolutionNotes] = useState<string>('');
  const [municipalSealVisible, setMunicipalSealVisible] = useState<boolean>(false);

  const activeIssues = issues.filter(i => i.status !== 'resolved');
  const selectedIssue = issues.find(i => i.id === selectedIssueId) || null;

  const handleResolveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIssueId || !resolutionNotes.trim()) return;
    onResolveIssue(selectedIssueId, resolutionNotes);
    setResolutionNotes('');
    setSelectedIssueId(null);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Admin Welcome Jumbotron banner */}
      <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-widest block">
              E-GOVERNANCE COMMAND HUB
            </span>
            <h2 className="font-sans font-extrabold text-2xl tracking-tight">
              Authority Dispatch Console
            </h2>
            <p className="text-xs text-slate-400 font-medium max-w-xl">
              Inspect citizen audits, track AI prioritized risk indexes, assign repair contractors, and mark citizen tickets as resolved.
            </p>
          </div>
          <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl px-4 py-2 text-center shrink-0">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Pending Action</span>
            <span className="text-xl font-extrabold font-mono text-amber-500">{activeIssues.length} Tickets</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Active complaints List */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 h-[75vh] overflow-y-auto">
          <h3 className="font-sans font-extrabold text-slate-900 dark:text-white text-base">
            Priority Municipal Alert Queue
          </h3>

          {activeIssues.length === 0 ? (
            <p className="text-xs text-slate-400 text-center py-12">No pending citizen tickets in your jurisdiction queue.</p>
          ) : (
            <div className="space-y-3">
              {activeIssues.map(issue => {
                const cat = CATEGORY_DETAILS[issue.category];
                const status = STATUS_LABELS[issue.status];
                const isSelected = selectedIssueId === issue.id;

                return (
                  <div
                    key={issue.id}
                    onClick={() => setSelectedIssueId(issue.id)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-indigo-50/50 border-indigo-400 dark:bg-indigo-950/20 dark:border-indigo-800'
                        : 'bg-white border-slate-100 dark:bg-slate-950 dark:border-slate-800 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`inline-flex px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${cat.color}`}>
                        {cat.label}
                      </span>
                      <span className={`inline-flex px-2 py-0.5 rounded text-[9px] font-bold border ${SEVERITY_COLORS[issue.severity]}`}>
                        {issue.severity.toUpperCase()}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 font-semibold ml-auto">{issue.location.city}</span>
                    </div>

                    <h4 className="font-sans font-extrabold text-sm text-slate-900 dark:text-white mb-1">
                      {issue.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal line-clamp-2">
                      {issue.description}
                    </p>

                    <div className="flex items-center justify-between border-t border-slate-50 dark:border-slate-800/30 pt-2.5 mt-3 text-[10px] text-slate-400 font-bold">
                      <span className="text-slate-500 flex items-center space-x-1.5 font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                        <span>Status: {status.label}</span>
                      </span>
                      <span className="font-mono">Reporters Rank Points: {issue.trustScore}% Verified</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Active resolution controller and Official PDF export */}
        <div className="space-y-6">
          {selectedIssue ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3">
                <h4 className="font-sans font-extrabold text-slate-900 dark:text-white text-sm">
                  Jurisdiction Control Board
                </h4>
                <ShieldCheck className="w-5 h-5 text-indigo-500" />
              </div>

              {/* Status Update timelines */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase font-mono block">Modify Workflow State</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onUpdateStatus(selectedIssue.id, 'authority_dispatched')}
                    disabled={selectedIssue.status === 'authority_dispatched'}
                    className="px-3 py-2 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:hover:bg-amber-950/40 rounded-xl text-xs font-bold border border-amber-200 dark:border-amber-900/30 disabled:opacity-50 cursor-pointer"
                  >
                    🚀 Dispatch Crew
                  </button>
                  <button
                    onClick={() => onUpdateStatus(selectedIssue.id, 'community_audited')}
                    disabled={selectedIssue.status === 'community_audited'}
                    className="px-3 py-2 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-800 disabled:opacity-50 cursor-pointer"
                  >
                    🔄 Re-Audit Check
                  </button>
                </div>
              </div>

              {/* Action Form */}
              <form onSubmit={handleResolveSubmit} className="space-y-4 border-t border-slate-100 dark:border-slate-800/60 pt-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase font-mono block">Resolve Note & Contractor Details</label>
                  <textarea
                    value={resolutionNotes}
                    onChange={(e) => setResolutionNotes(e.target.value)}
                    required
                    rows={3}
                    placeholder="Describe repair steps executed, materials spent, and technical clearance codes."
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white text-xs font-semibold rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-200 dark:shadow-none flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <CheckSquare className="w-4 h-4" />
                  <span>Finalize & Mark RESOLVED</span>
                </button>
              </form>

              {/* Official Document Export tool (innovative feature!) */}
              <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 space-y-3">
                <span className="text-[11px] font-bold text-slate-400 uppercase font-mono block">Municipal Escalation Document</span>
                <button
                  onClick={() => setMunicipalSealVisible(!municipalSealVisible)}
                  className="w-full py-2 border border-dashed border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Draft AI E-Governance Letter</span>
                </button>

                {municipalSealVisible && (
                  <div className="p-4 bg-amber-50/40 dark:bg-slate-950/80 border border-amber-200 dark:border-slate-800 rounded-xl text-[10px] leading-relaxed text-slate-600 dark:text-slate-400 font-mono space-y-2">
                    <div className="text-center border-b border-amber-200/50 pb-2">
                      <span className="font-bold text-slate-800 dark:text-white block">OFFICE OF THE MUNICIPAL COMMISSIONER</span>
                      <span>GOVERNMENT OF INDIA REGISTRATION DIVISION</span>
                    </div>
                    <div>
                      <strong>REF ID:</strong> {selectedIssue.id.toUpperCase()}<br />
                      <strong>DEPARTMENT:</strong> {selectedIssue.assignedAuthority?.department || 'PUBLIC WORKS CELL'}<br />
                      <strong>MUNICIPAL ACT:</strong> SECTION 142 METROPOLITAN INFRASTRUCTURE AUDIT CODE.
                    </div>
                    <p className="border-t border-amber-200/50 pt-2 text-justify">
                      The active public breakdown concerning "{selectedIssue.title}" at location coordinates ({selectedIssue.location.lat}, {selectedIssue.location.lng}) is hereby authorized for expedited repair using budgeted resources: {selectedIssue.actionPlan?.requiredResources.join(', ') || 'municipal assets'}.
                    </p>
                    <div className="text-right pt-2 text-[9px] font-bold">
                      Digital Signature Verified
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm text-center py-12 text-slate-400 text-xs">
              Select an active citizen ticket from the queue to dispatch crews, allocate resources, or resolve.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
