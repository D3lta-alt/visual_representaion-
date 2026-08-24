import React, { useEffect, useMemo, useState } from 'react';
import { ChatMessage } from '../types/message';
import { computeExtractionStats, deriveSource } from '../core/stats';
import { Sidebar } from './components/Sidebar';
import { MessagesTab } from './components/MessagesTab';
import { StatisticsTab } from './components/StatisticsTab';
import { ParticipantsTab } from './components/ParticipantsTab';
import { AttachmentsTab } from './components/AttachmentsTab';
import { SettingsTab } from './components/SettingsTab';
import { IconCheck, IconMessage } from './icons';

type Tab = 'messages' | 'statistics' | 'participants' | 'attachments' | 'settings';

const TABS: { id: Tab; label: string }[] = [
  { id: 'messages', label: 'Messages' },
  { id: 'statistics', label: 'Statistics' },
  { id: 'participants', label: 'Participants' },
  { id: 'attachments', label: 'Attachments' },
  { id: 'settings', label: 'Settings' },
];

export function ResultsApp() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>('messages');

  useEffect(() => {
    chrome.runtime.sendMessage({ type: 'GET_MESSAGES' }, (response) => {
      if (response?.messages) setMessages(response.messages);
      setLoading(false);
    });

    // If extraction is still running on the source tab while this page is
    // open, keep the view live rather than showing a stale snapshot.
    const listener = (msg: any) => {
      if (msg.type === 'PROGRESS_UPDATE' && msg.messages) setMessages(msg.messages);
    };
    chrome.runtime.onMessage.addListener(listener);
    return () => chrome.runtime.onMessage.removeListener(listener);
  }, []);

  const stats = useMemo(() => computeExtractionStats(messages), [messages]);
  const source = useMemo(() => deriveSource(messages), [messages]);

  return (
    <div className="flex min-h-screen bg-[#0b1120] text-slate-200">
      <Sidebar messages={messages} stats={stats} loading={loading} />

      <main className="flex-1 min-w-0 p-6">
        <div className="flex items-start justify-between mb-5">
          <div>
            <h1 className="text-xl font-semibold text-slate-100">Extraction Result</h1>
            <p className="text-sm text-slate-500 mt-0.5">{source.conversation}</p>
          </div>
          {!loading && (
            <div className="flex items-center gap-2 text-green-400 text-sm font-medium shrink-0">
              {stats.totalMessages.toLocaleString()} messages extracted
              <IconCheck className="w-5 h-5" />
            </div>
          )}
        </div>

        <nav className="flex items-center gap-1 border-b border-slate-800 mb-5">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
                tab === t.id
                  ? 'border-green-500 text-green-400'
                  : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              {t.label.toUpperCase()}
            </button>
          ))}
        </nav>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-slate-500">
            <p>Loading extracted messages…</p>
          </div>
        ) : messages.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {tab === 'messages' && <MessagesTab messages={messages} conversationTitle={source.conversation} />}
            {tab === 'statistics' && <StatisticsTab stats={stats} />}
            {tab === 'participants' && <ParticipantsTab stats={stats} />}
            {tab === 'attachments' && <AttachmentsTab messages={messages} />}
            {tab === 'settings' && <SettingsTab />}
          </>
        )}
      </main>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center text-slate-500">
      <div className="w-14 h-14 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
        <IconMessage className="w-6 h-6" />
      </div>
      <p className="text-slate-300 font-medium mb-1">No messages extracted yet</p>
      <p className="text-sm max-w-sm">
        Open the extension popup on a supported chat page (WhatsApp Web, Messenger, Telegram, Discord, or
        Instagram) and click Extract, then reopen this page.
      </p>
    </div>
  );
}
