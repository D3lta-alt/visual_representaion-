import React, { useEffect, useMemo, useState } from 'react';
import { useStore } from './store';
import { StatsBar } from './components/StatsBar';
import { TableView } from './components/TableView';
import { ChatView } from './components/ChatView';
import { JsonView } from './components/JsonView';
import { AttachmentsView } from './components/AttachmentsView';
import { SearchFilterBar } from './components/SearchFilterBar';
import { ExportManager, ExportFormat } from '../core/export-manager';
import type { ChatMessage } from '../types/message';

const EXPORT_MIME_TYPES: Record<Exclude<ExportFormat, 'pdf'>, string> = {
  txt: 'text/plain',
  csv: 'text/csv',
  json: 'application/json',
  html: 'text/html'
};

function matchesSearch(message: ChatMessage, query: string): boolean {
  const q = query.toLowerCase();
  if (message.sender?.toLowerCase().includes(q)) return true;
  if (message.text?.toLowerCase().includes(q)) return true;
  return message.attachments.some((a) => a.name.toLowerCase().includes(q));
}

const VIEW_TABS = [
  { id: 'table', label: 'Table' },
  { id: 'chat', label: 'Chat' },
  { id: 'json', label: 'JSON' },
  { id: 'attachments', label: 'Attachments' },
] as const;

type StatusKind = 'info' | 'success' | 'error';

export default function App() {
  const { messages, search, setMessages } = useStore();
  const [view, setView] = useState<'table' | 'chat' | 'json' | 'attachments'>('table');
  const [platform, setPlatform] = useState<string>('');
  const [tabId, setTabId] = useState<number | undefined>(undefined);
  const [detectedPlatform, setDetectedPlatform] = useState<string | null>(null);
  const [status, setStatus] = useState<{ text: string; kind: StatusKind } | null>(null);

  useEffect(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
      if (tab?.id === undefined) {
        setStatus({ text: 'No active tab found.', kind: 'error' });
        return;
      }
      setTabId(tab.id);

      // Confirm there's actually a content script listening on this tab before
      // the user clicks anything, so "wrong tab" is diagnosable up front instead
      // of looking identical to "extraction found nothing" (see BUG-021).
      chrome.tabs.sendMessage(tab.id, { type: 'DETECT_PLATFORM' }, (response) => {
        if (chrome.runtime.lastError || !response) {
          setDetectedPlatform(null);
          setStatus({
            text: "Can't reach a content script on this tab. Open WhatsApp Web, Messenger, Telegram Web, Discord, or an Instagram DM thread, then reopen this popup.",
            kind: 'error'
          });
          return;
        }
        setDetectedPlatform(response.platform ?? null);
      });
    });

    // Pull whatever's already in storage so reopening the popup doesn't lose
    // previously-extracted data (see BUG-005/BUG-006).
    chrome.runtime.sendMessage({ type: 'GET_MESSAGES' }, (response) => {
      if (response?.messages) setMessages(response.messages);
    });

    const listener = (msg: any) => {
      if (msg.type === 'PROGRESS_UPDATE') {
        setMessages(msg.messages);
      }
    };
    chrome.runtime.onMessage.addListener(listener);
    return () => chrome.runtime.onMessage.removeListener(listener);
  }, []);

  const filteredMessages = useMemo(
    () => (search ? messages.filter((m) => matchesSearch(m, search)) : messages),
    [messages, search]
  );

  const handleExport = (format: Exclude<ExportFormat, 'pdf'>) => {
    const content = ExportManager.export(messages, format);
    ExportManager.download(content, `chat-export.${format}`, EXPORT_MIME_TYPES[format]);
  };

  const [busy, setBusy] = useState(false);

  // Every button below goes through here. Previously each click fired
  // chrome.tabs.sendMessage and threw the result away — a missing content
  // script, a genuine 0-messages-found result, and a real success all looked
  // exactly the same to the user: nothing happened. This surfaces all three
  // distinctly (see BUG-021).
  const sendToContentScript = async (type: string) => {
    if (tabId === undefined) {
      setStatus({ text: 'No active tab found.', kind: 'error' });
      return;
    }
    setBusy(true);
    try {
      const response = await chrome.tabs.sendMessage(tabId, { type });

      if (!response || response.success === false) {
        setStatus({ text: response?.error || 'The content script reported an error.', kind: 'error' });
        return;
      }

      if (type === 'START_EXTRACTION') {
        const newCount = response.newCount ?? 0;
        const total = response.progress?.found ?? 0;
        if (newCount === 0) {
          setStatus({
            text: `Found 0 new messages on screen (session total: ${total}). If this platform's adapter is still a stub or its selectors are stale, extraction will always return 0 here — use Options → Inspector Mode to pick the real elements.`,
            kind: 'info'
          });
        } else {
          setStatus({ text: `Extracted ${newCount} new message(s). Session total: ${total}.`, kind: 'success' });
        }
      } else if (type === 'START_SCROLL') {
        setStatus({ text: 'Auto-scroll started — loading older history.', kind: 'success' });
      } else if (type === 'PAUSE_SCROLL') {
        setStatus({ text: 'Scroll paused.', kind: 'info' });
      }
    } catch (err) {
      // chrome.tabs.sendMessage rejects with "Could not establish connection.
      // Receiving end does not exist." when no content script is listening on
      // this tab — by far the most common reason these buttons look dead.
      setStatus({
        text: "Couldn't reach this tab's content script. Make sure you're on a supported chat page (WhatsApp Web, Messenger, Telegram Web, Discord, or an Instagram DM) and that the page has finished loading, then try again.",
        kind: 'error'
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-w-[800px] min-h-[600px] bg-[#0b1120] text-slate-200">
      <header className="bg-[#0d1526] border-b border-slate-800 p-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold text-slate-100">Chat Extractor</h1>
        <div className="flex gap-2">
          <button
            onClick={() => sendToContentScript('START_EXTRACTION')}
            disabled={busy}
            className="bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-white text-sm font-medium px-3 py-1.5 rounded-md"
          >
            Extract
          </button>
          <button
            onClick={() => sendToContentScript('START_SCROLL')}
            disabled={busy}
            className="bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-slate-200 text-sm font-medium px-3 py-1.5 rounded-md"
          >
            Start Scroll
          </button>
          <button
            onClick={() => sendToContentScript('PAUSE_SCROLL')}
            disabled={busy}
            className="bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-slate-200 text-sm font-medium px-3 py-1.5 rounded-md"
          >
            Pause
          </button>
        </div>
      </header>

      <div
        className={`px-4 py-1.5 text-xs border-b border-slate-800 ${
          status?.kind === 'error'
            ? 'bg-red-950/40 text-red-300'
            : status?.kind === 'success'
            ? 'bg-green-950/40 text-green-300'
            : 'bg-slate-900/40 text-slate-400'
        }`}
      >
        {status?.text ?? (detectedPlatform ? `Detected: ${detectedPlatform}` : 'Detecting page…')}
      </div>

      <StatsBar />

      <main className="flex gap-4 p-4">
        <aside className="w-64 shrink-0 bg-[#0d1526] border border-slate-800 rounded-lg p-4 h-fit">
          <h2 className="font-medium text-xs tracking-wide text-slate-500 mb-2">SOURCE</h2>
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-md px-2 py-1.5 text-sm text-slate-200"
          >
            <option value="">All</option>
            <option>WhatsApp Web</option>
            <option>Telegram Web</option>
            <option>Messenger</option>
            <option>Discord</option>
            <option>Instagram</option>
          </select>

          <h2 className="font-medium text-xs tracking-wide text-slate-500 mt-4 mb-2">CONVERSATION</h2>
          <button className="w-full text-left px-2 py-1.5 text-sm text-slate-200 hover:bg-slate-800 rounded-md">
            Project Discussion
          </button>

          <div className="mt-6 flex flex-col gap-2">
            <button
              className="w-full bg-green-600 hover:bg-green-500 transition-colors text-white p-2 rounded-md font-medium text-sm"
              onClick={() => chrome.tabs.create({ url: chrome.runtime.getURL('src/results/results.html') })}
            >
              View Full Results
            </button>
            <button
              className="w-full bg-blue-600 hover:bg-blue-500 transition-colors text-white p-2 rounded-md text-sm"
              onClick={() => handleExport('json')}
            >
              Export JSON
            </button>
            <button
              className="w-full bg-slate-800 hover:bg-slate-700 transition-colors text-slate-200 p-2 rounded-md text-sm"
              onClick={() => handleExport('txt')}
            >
              Copy Text
            </button>
          </div>
        </aside>

        <section className="flex-1 min-w-0 bg-[#0d1526] border border-slate-800 rounded-lg p-4">
          <SearchFilterBar />
          <div className="flex gap-1 mt-3 bg-slate-900 border border-slate-800 rounded-md p-0.5 w-fit">
            {VIEW_TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setView(t.id)}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  view === t.id ? 'bg-green-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-3">
            {view === 'table' && <TableView messages={filteredMessages} />}
            {view === 'chat' && <ChatView messages={filteredMessages} />}
            {view === 'json' && <JsonView messages={filteredMessages} />}
            {view === 'attachments' && <AttachmentsView messages={filteredMessages} />}
          </div>
        </section>
      </main>

      <footer className="bg-[#0d1526] border-t border-slate-800 p-2 text-center text-xs text-slate-500">
        🔒 Processed locally — Your conversation data does not leave this browser.
      </footer>
    </div>
  );
}
