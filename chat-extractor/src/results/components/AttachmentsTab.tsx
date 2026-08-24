import React, { useState } from 'react';
import { ChatMessage } from '../../types/message';
import { typeBadgeClass } from '../../core/stats';
import { IconPaperclip } from '../icons';

const TYPE_EMOJI: Record<string, string> = {
  image: '🖼️', video: '🎬', audio: '🎵', voice: '🎤', document: '📄',
  pdf: '📕', sticker: '🏷️', gif: '✨', other: '📎',
};

export function AttachmentsTab({ messages }: { messages: ChatMessage[] }) {
  const [filter, setFilter] = useState('all');

  const all = messages.flatMap((m) => m.attachments.map((a) => ({ ...a, sender: m.sender, timestamp: m.timestamp })));
  const filterOptions = ['all', ...Array.from(new Set(all.map((a) => a.type)))];
  const filtered = filter === 'all' ? all : all.filter((a) => a.type === filter);

  if (all.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-500">
        <IconPaperclip className="w-8 h-8 mb-2" />
        <p>No attachments in this extraction.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex gap-2 flex-wrap mb-4">
        {filterOptions.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors ${
              filter === f ? 'bg-green-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {filtered.map((att, idx) => (
          <div key={idx} className="bg-slate-900/60 border border-slate-800 rounded-lg p-3.5">
            <div className="flex items-start gap-2">
              <span className="text-lg leading-none">{TYPE_EMOJI[att.type] || '📎'}</span>
              <span className="text-slate-200 text-sm break-all">{att.name}</span>
            </div>
            <span className={`inline-block mt-2 px-2 py-0.5 rounded-full border text-[11px] ${typeBadgeClass(att.type)}`}>
              {att.type}
            </span>
            <div className="text-xs text-slate-500 mt-2 space-y-0.5">
              <div>From: {att.sender || 'Unknown'}</div>
              <div>{att.timestamp || 'Unknown time'}</div>
              <div>
                {att.previewAvailable ? '✅ Preview available' : '— No preview'} · {att.downloadAvailable ? '✅ Downloadable' : '— Not downloadable'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
