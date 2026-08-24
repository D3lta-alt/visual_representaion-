import React from 'react';
import { ExtractionStats } from '../../core/stats';
import { IconMessage, IconUsers, IconCalendar, IconClock, IconPaperclip } from '../icons';

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-4 flex items-center gap-3">
      <div className="w-10 h-10 rounded-md bg-slate-800 flex items-center justify-center text-green-400 shrink-0">{icon}</div>
      <div>
        <div className="text-xs text-slate-500">{label}</div>
        <div className="text-slate-100 font-semibold text-lg">{value}</div>
      </div>
    </div>
  );
}

function BarRow({ label, count, max, color }: { label: string; count: number; max: number; color: string }) {
  const pct = max === 0 ? 0 : Math.round((count / max) * 100);
  return (
    <div className="flex items-center gap-3">
      <span className="w-28 text-sm text-slate-300 capitalize shrink-0 truncate">{label}</span>
      <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="w-10 text-right text-sm text-slate-400 shrink-0">{count}</span>
    </div>
  );
}

export function StatisticsTab({ stats }: { stats: ExtractionStats }) {
  const typeEntries = Object.entries(stats.attachmentsByType).sort((a, b) => b[1] - a[1]);
  const maxTypeCount = Math.max(1, ...typeEntries.map(([, c]) => c));
  const topParticipants = stats.participants.slice(0, 8);
  const maxParticipantCount = Math.max(1, ...topParticipants.map((p) => p.messageCount));

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <StatCard icon={<IconMessage />} label="Total Messages" value={stats.totalMessages.toLocaleString()} />
        <StatCard icon={<IconUsers />} label="Participants" value={stats.participants.length} />
        <StatCard icon={<IconCalendar />} label="Date Range" value={stats.dateRange.start ? `${stats.dateRange.start} – ${stats.dateRange.end}` : 'Unknown'} />
        <StatCard icon={<IconClock />} label="Duration" value={stats.durationLabel || 'Unknown'} />
        <StatCard icon={<IconPaperclip />} label="Attachments" value={stats.attachmentCount.toLocaleString()} />
      </div>

      {stats.hasUnparsedTimestamps && (
        <p className="text-xs text-amber-400 -mt-3">
          Date range and duration are based on the timestamps that could be parsed — some messages had a format that couldn't be read.
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-semibold tracking-wide text-slate-500 mb-4">MESSAGES BY PARTICIPANT</div>
          {topParticipants.length === 0 ? (
            <p className="text-sm text-slate-500">No sender data available.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {topParticipants.map((p) => (
                <BarRow key={p.name} label={p.name} count={p.messageCount} max={maxParticipantCount} color="bg-green-500" />
              ))}
            </div>
          )}
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-semibold tracking-wide text-slate-500 mb-4">ATTACHMENTS BY TYPE</div>
          {typeEntries.length === 0 ? (
            <p className="text-sm text-slate-500">No attachments found.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {typeEntries.map(([type, count]) => (
                <BarRow key={type} label={type} count={count} max={maxTypeCount} color="bg-blue-500" />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
