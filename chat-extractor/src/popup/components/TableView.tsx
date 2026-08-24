// src/popup/components/TableView.tsx
import React from 'react';
import { ChatMessage } from '../../types/message';
import { senderColor, typeBadgeClass } from '../../core/stats';

interface TableViewProps {
  messages: ChatMessage[];
}

export function TableView({ messages }: TableViewProps) {
  if (messages.length === 0) {
    return <p className="text-sm text-slate-500 py-8 text-center">No messages yet — click Extract on the chat page.</p>;
  }

  return (
    <div className="overflow-auto max-h-[400px] rounded-lg border border-slate-800">
      <table className="w-full text-sm">
        <thead className="sticky top-0 bg-slate-900">
          <tr className="text-left text-slate-400">
            <th className="px-3 py-2 font-medium">#</th>
            <th className="px-3 py-2 font-medium">Timestamp</th>
            <th className="px-3 py-2 font-medium">Sender</th>
            <th className="px-3 py-2 font-medium">Message</th>
            <th className="px-3 py-2 font-medium">Type</th>
            <th className="px-3 py-2 font-medium">Attachment</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((m, i) => {
            const color = senderColor(m.sender);
            return (
              <tr key={m.id} className="border-t border-slate-800 hover:bg-slate-900/40">
                <td className="px-3 py-2 text-slate-500">{i + 1}</td>
                <td className="px-3 py-2 text-slate-400 whitespace-nowrap">{m.timestamp || '—'}</td>
                <td className={`px-3 py-2 font-medium ${color.text}`}>{m.sender || 'Unknown'}</td>
                <td className="px-3 py-2 text-slate-200">
                  {m.text || (m.attachments.length > 0 ? m.attachments.map((a) => a.name).join(', ') : '[Media]')}
                </td>
                <td className="px-3 py-2">
                  <span className={`inline-block px-2 py-0.5 rounded-full border text-xs ${typeBadgeClass(m.type)}`}>
                    {m.type}
                  </span>
                </td>
                <td className="px-3 py-2 text-slate-400">
                  {m.attachments.map((a) => `${a.type}: ${a.name}`).join('; ') || '—'}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
