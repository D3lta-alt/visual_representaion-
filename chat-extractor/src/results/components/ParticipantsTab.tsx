import React from 'react';
import { ExtractionStats, senderColor } from '../../core/stats';
import { IconUsers } from '../icons';

export function ParticipantsTab({ stats }: { stats: ExtractionStats }) {
  if (stats.participants.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-500">
        <IconUsers className="w-8 h-8 mb-2" />
        <p>No sender information was found in this extraction.</p>
      </div>
    );
  }

  const maxCount = stats.participants[0].messageCount;

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-lg divide-y divide-slate-800">
      {stats.participants.map((p, i) => {
        const color = senderColor(p.name);
        const pct = stats.totalMessages === 0 ? 0 : ((p.messageCount / stats.totalMessages) * 100).toFixed(1);
        const barPct = Math.round((p.messageCount / maxCount) * 100);
        return (
          <div key={p.name} className="p-4 flex items-center gap-4">
            <span className="w-6 text-slate-600 text-sm text-right">{i + 1}</span>
            <div className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold shrink-0 ${color.badge} border`}>
              {p.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className={`font-medium truncate ${color.text}`}>{p.name}</div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1.5 max-w-xs">
                <div className={`h-full rounded-full bg-current opacity-70 ${color.text}`} style={{ width: `${barPct}%` }} />
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-slate-100 font-medium">{p.messageCount.toLocaleString()}</div>
              <div className="text-xs text-slate-500">{pct}%</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
