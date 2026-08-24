// src/popup/components/JsonView.tsx
import React from 'react';
import { ChatMessage } from '../../types/message';

interface JsonViewProps {
  messages: ChatMessage[];
}

export function JsonView({ messages }: JsonViewProps) {
  return (
    <pre className="whitespace-pre-wrap max-h-[500px] overflow-y-auto bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-300 font-mono">
      {JSON.stringify(messages, null, 2)}
    </pre>
  );
}
