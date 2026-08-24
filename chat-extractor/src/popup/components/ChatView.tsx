// src/popup/components/ChatView.tsx
import React from 'react';
import { ChatMessage } from '../../types/message';
import { senderColor } from '../../core/stats';

interface ChatViewProps {
  messages: ChatMessage[];
}

export function ChatView({ messages }: ChatViewProps) {
  if (messages.length === 0) {
    return <p className="text-sm text-slate-500 py-8 text-center">No messages yet — click Extract on the chat page.</p>;
  }

  return (
    <div className="max-h-[500px] overflow-y-auto divide-y divide-slate-800 border border-slate-800 rounded-lg">
      {messages.map((m) => {
        const color = senderColor(m.sender);
        return (
          <div key={m.id} className="px-3 py-2.5 hover:bg-slate-900/40">
            <div className="flex items-baseline gap-2">
              <strong className={`text-sm ${color.text}`}>{m.sender || 'Unknown'}</strong>
              <span className="text-slate-500 text-xs">{m.timestamp || ''}</span>
            </div>
            {m.text && <div className="text-slate-200 text-sm mt-0.5">{m.text}</div>}
            {m.attachments.map((a) => (
              <div key={a.id} className="text-slate-400 text-sm mt-0.5">
                📎 {a.name}
                {a.duration ? ` (${a.duration})` : ''}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
