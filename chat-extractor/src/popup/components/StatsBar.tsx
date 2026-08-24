// src/popup/components/StatsBar.tsx
import React from 'react';
import { useStore } from '../store';

export function StatsBar() {
  const stats = useStore((state) => state.stats);
  return (
    <div className="bg-slate-900/60 border-b border-slate-800 px-4 py-2 flex gap-6 flex-wrap text-sm text-slate-300">
      <span>Messages: <span className="text-slate-100 font-medium">{stats.totalMessages}</span></span>
      <span>Participants: <span className="text-slate-100 font-medium">{stats.participants}</span></span>
      <span>Attachments: <span className="text-slate-100 font-medium">{stats.attachments}</span></span>
    </div>
  );
}
