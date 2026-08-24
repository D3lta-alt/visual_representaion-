// src/popup/components/AttachmentsView.tsx
import React, { useState } from 'react';
import { ChatMessage } from '../../types/message';

interface AttachmentsViewProps {
  messages: ChatMessage[];
}

const TYPE_EMOJI: Record<string, string> = {
  image: '🖼️', video: '🎬', audio: '🎵', voice: '🎤', document: '📄',
  pdf: '📕', sticker: '🏷️', gif: '✨',
};

export function AttachmentsView({ messages }: AttachmentsViewProps) {
  const [filter, setFilter] = useState<string>('all');

  const allAttachments = messages.flatMap((m) =>
    m.attachments.map((a) => ({ ...a, sender: m.sender, timestamp: m.timestamp }))
  );

  const filteredAttachments =
    filter === 'all' ? allAttachments : allAttachments.filter((a) => a.type === filter);

  const filterOptions = ['all', 'image', 'video', 'audio', 'voice', 'document', 'pdf', 'sticker', 'gif', 'other'];

  if (allAttachments.length === 0) {
    return <p className="text-sm text-slate-500 py-8 text-center">No attachments found.</p>;
  }

  return (
    <div>
      <div className="flex gap-2 mb-3 flex-wrap">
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

      <div className="max-h-[400px] overflow-y-auto flex flex-col gap-2">
        {filteredAttachments.map((att, idx) => (
          <div key={idx} className="border border-slate-800 rounded-lg p-3 bg-slate-900/60">
            <div className="text-slate-200 text-sm">
              {TYPE_EMOJI[att.type] || '📎'} {att.name}
            </div>
            <div className="text-xs text-slate-500 mt-1">Sender: {att.sender || 'Unknown'}</div>
            <div className="text-xs text-slate-500">Time: {att.timestamp || 'Unknown'}</div>
            <div className="text-xs text-slate-500">
              Preview: {att.previewAvailable ? '✅ Available' : '❌ Not available'} · Download:{' '}
              {att.downloadAvailable ? '✅ Available' : '❌ Not available'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
