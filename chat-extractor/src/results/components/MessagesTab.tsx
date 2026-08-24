import React, { useMemo, useState } from 'react';
import { ChatMessage, MessageType } from '../../types/message';
import { DataTable } from './DataTable';
import { ExportFormatsPanel, PreviewPanel } from './ExportPanels';
import { IconSearch, IconFilter, IconTable, IconChat, IconBraces, IconUsers } from '../icons';
import { senderColor } from '../../core/stats';

type ViewMode = 'table' | 'chat' | 'json';

function matchesSearch(message: ChatMessage, query: string): boolean {
  const q = query.toLowerCase();
  if (message.sender?.toLowerCase().includes(q)) return true;
  if (message.text?.toLowerCase().includes(q)) return true;
  return message.attachments.some((a) => a.name.toLowerCase().includes(q));
}

export function MessagesTab({ messages, conversationTitle }: { messages: ChatMessage[]; conversationTitle: string }) {
  const [view, setView] = useState<ViewMode>('table');
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<Set<MessageType>>(new Set());
  const [filterOpen, setFilterOpen] = useState(false);

  const availableTypes = useMemo(
    () => Array.from(new Set(messages.map((m) => m.type))).sort(),
    [messages]
  );

  const filtered = useMemo(() => {
    return messages.filter((m) => {
      if (search && !matchesSearch(m, search)) return false;
      if (typeFilter.size > 0 && !typeFilter.has(m.type)) return false;
      return true;
    });
  }, [messages, search, typeFilter]);

  const toggleType = (t: MessageType) => {
    setTypeFilter((prev) => {
      const next = new Set(prev);
      if (next.has(t)) next.delete(t); else next.add(t);
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[240px]">
          <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search messages..."
            className="w-full bg-slate-900/60 border border-slate-800 rounded-md pl-9 pr-3 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-green-600/50"
          />
        </div>

        <div className="flex items-center bg-slate-900/60 border border-slate-800 rounded-md p-0.5">
          {([
            { mode: 'table', icon: IconTable, label: 'Table View' },
            { mode: 'chat', icon: IconChat, label: 'Chat View' },
            { mode: 'json', icon: IconBraces, label: 'JSON View' },
          ] as const).map(({ mode, icon: Icon, label }) => (
            <button
              key={mode}
              onClick={() => setView(mode)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                view === mode ? 'bg-green-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </div>

        <div className="relative">
          <button
            onClick={() => setFilterOpen((o) => !o)}
            className={`flex items-center gap-2 px-3 py-2 rounded-md border text-sm font-medium transition-colors ${
              typeFilter.size > 0 ? 'border-green-600 text-green-400 bg-green-600/10' : 'border-slate-800 text-slate-300 hover:bg-slate-800/50'
            }`}
          >
            <IconFilter className="w-4 h-4" /> Filter {typeFilter.size > 0 && `(${typeFilter.size})`}
          </button>
          {filterOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-slate-900 border border-slate-800 rounded-lg shadow-xl p-3 z-10">
              <div className="text-xs font-semibold text-slate-500 mb-2">MESSAGE TYPE</div>
              <div className="flex flex-col gap-1.5 max-h-52 overflow-y-auto">
                {availableTypes.map((t) => (
                  <label key={t} className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                    <input type="checkbox" checked={typeFilter.has(t)} onChange={() => toggleType(t)} className="accent-green-600" />
                    {t}
                  </label>
                ))}
              </div>
              {typeFilter.size > 0 && (
                <button onClick={() => setTypeFilter(new Set())} className="text-xs text-slate-500 hover:text-slate-300 mt-2">
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {view === 'table' && <DataTable messages={filtered} />}

      {view === 'chat' && (
        <div className="border border-slate-800 rounded-lg divide-y divide-slate-800 max-h-[560px] overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="text-center text-slate-500 py-16">No messages match right now.</p>
          ) : (
            filtered.map((m) => {
              const color = senderColor(m.sender);
              return (
                <div key={m.id} className="p-3.5 hover:bg-slate-900/40">
                  <div className="flex items-baseline gap-2">
                    <IconUsers className="w-3.5 h-3.5 text-slate-600" />
                    <span className={`font-medium text-sm ${color.text}`}>{m.sender || 'Unknown'}</span>
                    <span className="text-xs text-slate-500">{m.timestamp || ''}</span>
                  </div>
                  {m.text && <p className="text-slate-200 text-sm mt-1 ml-5.5">{m.text}</p>}
                  {m.attachments.map((a) => (
                    <div key={a.id} className="text-sm text-slate-400 mt-1 ml-5.5">📎 {a.name}</div>
                  ))}
                </div>
              );
            })
          )}
        </div>
      )}

      {view === 'json' && (
        <pre className="border border-slate-800 rounded-lg p-4 text-xs text-slate-300 max-h-[560px] overflow-auto font-mono">
          {JSON.stringify(filtered, null, 2)}
        </pre>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-2">
        <PreviewPanel messages={filtered} />
        <ExportFormatsPanel messages={filtered} conversationTitle={conversationTitle} />
      </div>
    </div>
  );
}
