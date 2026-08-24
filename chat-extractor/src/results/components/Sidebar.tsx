import React from 'react';
import { ChatMessage } from '../../types/message';
import { ExtractionStats, deriveSource } from '../../core/stats';
import { ExportManager } from '../../core/export-manager';
import {
  IconLogo, IconMessage, IconUsers, IconCalendar, IconClock, IconPaperclip,
  IconDownload, IconCopy, IconRefresh, IconLock,
} from '../icons';

interface SidebarProps {
  messages: ChatMessage[];
  stats: ExtractionStats;
  loading: boolean;
}

function SummaryRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-slate-500 mt-0.5">{icon}</div>
      <div>
        <div className="text-xs text-slate-500">{label}</div>
        <div className="text-slate-100 font-medium">{value}</div>
      </div>
    </div>
  );
}

export function Sidebar({ messages, stats, loading }: SidebarProps) {
  const source = deriveSource(messages);

  const copyAllAsText = async () => {
    const text = ExportManager.toTxt(messages);
    await navigator.clipboard.writeText(text);
  };

  const startNewExtraction = () => {
    // The results page doesn't drive extraction itself (that happens on the
    // platform's own tab via the content script) — closing this tab and
    // pointing the person back to the popup is the honest affordance here.
    if (confirm('This closes the results tab. Start a new extraction from the extension popup on the chat page. Continue?')) {
      window.close();
    }
  };

  return (
    <aside className="w-[280px] shrink-0 border-r border-slate-800 bg-[#0d1526] flex flex-col h-screen sticky top-0">
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <IconLogo className="text-green-400" />
          <span className="font-semibold text-slate-100">Chat Extractor</span>
        </div>
        <span className="text-xs text-slate-500">v1.0.0</span>
      </div>

      <div className="px-5 py-3">
        {loading ? (
          <span className="text-sm text-slate-400">Loading…</span>
        ) : (
          <span className="text-sm text-green-400 font-medium">● Extraction Loaded</span>
        )}
      </div>

      <div className="px-5 flex flex-col gap-4 overflow-y-auto flex-1 pb-5">
        <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-semibold tracking-wide text-slate-500 mb-3">SOURCE</div>
          <div className="text-slate-100 font-medium">{source.platform}</div>
          {!source.isMixed && messages.length > 0 && (
            <div className="text-xs text-slate-500 mt-1 truncate">{messages[0].conversationId || ''}</div>
          )}
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-semibold tracking-wide text-slate-500 mb-3">CONVERSATION</div>
          <div className="flex items-start gap-3">
            <IconUsers className="text-slate-500 mt-0.5" />
            <div>
              <div className="text-slate-100 font-medium">{source.conversation}</div>
              <div className="text-xs text-slate-500">Participants: {stats.participants.length}</div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-4 flex flex-col gap-4">
          <div className="text-xs font-semibold tracking-wide text-slate-500">EXTRACTION SUMMARY</div>
          <SummaryRow icon={<IconMessage />} label="Total Messages" value={stats.totalMessages.toLocaleString()} />
          <SummaryRow icon={<IconUsers />} label="Participants" value={stats.participants.length} />
          <SummaryRow
            icon={<IconCalendar />}
            label="Date Range"
            value={stats.dateRange.start && stats.dateRange.end ? `${stats.dateRange.start} - ${stats.dateRange.end}` : 'Unknown'}
          />
          <SummaryRow icon={<IconClock />} label="Duration" value={stats.durationLabel || 'Unknown'} />
          <SummaryRow icon={<IconPaperclip />} label="Attachments" value={stats.attachmentCount.toLocaleString()} />
        </div>
      </div>

      <div className="p-5 pt-0 flex flex-col gap-2 border-t border-slate-800">
        <button
          onClick={() => ExportManager.download(ExportManager.toJson(messages), 'chat-export.json', 'application/json')}
          className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 transition-colors text-white font-medium py-2.5 rounded-md"
        >
          <IconDownload /> Export Messages
        </button>
        <button
          onClick={copyAllAsText}
          className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 transition-colors text-slate-200 font-medium py-2.5 rounded-md"
        >
          <IconCopy /> Copy All as Text
        </button>
        <button
          onClick={startNewExtraction}
          className="w-full flex items-center justify-center gap-2 text-red-400 hover:text-red-300 transition-colors font-medium py-2 mt-2 border-t border-slate-800 pt-4"
        >
          <IconRefresh /> Start New Extraction
        </button>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 justify-center pt-2">
          <IconLock className="w-3.5 h-3.5" /> Processed locally — never leaves this browser
        </div>
      </div>
    </aside>
  );
}
