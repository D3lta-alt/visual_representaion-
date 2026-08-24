import React, { useMemo, useState } from 'react';
import { ChatMessage } from '../../types/message';
import { senderColor, typeBadgeClass } from '../../core/stats';
import { IconChevronLeft, IconChevronRight, IconPaperclip } from '../icons';

interface DataTableProps {
  messages: ChatMessage[];
}

const PAGE_SIZE_OPTIONS = [25, 50, 100];

export function DataTable({ messages }: DataTableProps) {
  const [pageSize, setPageSize] = useState(25);
  const [page, setPage] = useState(0);

  const pageCount = Math.max(1, Math.ceil(messages.length / pageSize));
  const currentPage = Math.min(page, pageCount - 1);
  const pageMessages = useMemo(
    () => messages.slice(currentPage * pageSize, currentPage * pageSize + pageSize),
    [messages, currentPage, pageSize]
  );
  const startIdx = messages.length === 0 ? 0 : currentPage * pageSize + 1;
  const endIdx = Math.min(messages.length, currentPage * pageSize + pageSize);

  const goToPage = (p: number) => setPage(Math.max(0, Math.min(pageCount - 1, p)));

  // A short run of page numbers around the current page, with ellipses —
  // matches "1 2 3 … 98" rather than listing every page when there are many.
  const pageButtons = useMemo(() => {
    const buttons: number[] = [];
    const add = (n: number) => { if (!buttons.includes(n)) buttons.push(n); };
    add(0);
    for (let p = currentPage - 1; p <= currentPage + 1; p++) if (p > 0 && p < pageCount - 1) add(p);
    if (pageCount > 1) add(pageCount - 1);
    const withEllipses: (number | 'ellipsis')[] = [];
    let prev = -2;
    for (const p of buttons.sort((a, b) => a - b)) {
      if (p - prev > 1) withEllipses.push('ellipsis');
      withEllipses.push(p);
      prev = p;
    }
    return withEllipses;
  }, [currentPage, pageCount]);

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-500">
        <p className="text-slate-300 font-medium mb-1">No messages match right now</p>
        <p className="text-sm">Try clearing your search or filters.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="overflow-x-auto rounded-lg border border-slate-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-900/60 text-slate-400 text-left">
              <th className="px-4 py-2.5 font-medium w-12">#</th>
              <th className="px-4 py-2.5 font-medium w-44">Timestamp</th>
              <th className="px-4 py-2.5 font-medium w-32">Sender</th>
              <th className="px-4 py-2.5 font-medium">Message</th>
              <th className="px-4 py-2.5 font-medium w-28">Type</th>
            </tr>
          </thead>
          <tbody>
            {pageMessages.map((m, i) => {
              const color = senderColor(m.sender);
              return (
                <tr key={m.id} className="border-t border-slate-800 hover:bg-slate-900/40">
                  <td className="px-4 py-2.5 text-slate-500">{currentPage * pageSize + i + 1}</td>
                  <td className="px-4 py-2.5 text-slate-400 whitespace-nowrap">{m.timestamp || '—'}</td>
                  <td className={`px-4 py-2.5 font-medium ${color.text}`}>{m.sender || 'Unknown'}</td>
                  <td className="px-4 py-2.5 text-slate-200">
                    <div className="flex items-center gap-2">
                      {m.attachments.length > 0 && <IconPaperclip className="w-3.5 h-3.5 text-slate-500 shrink-0" />}
                      <span className="truncate max-w-[520px]">
                        {m.text || (m.attachments[0]?.name ?? '[No content]')}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className={`inline-block px-2 py-0.5 rounded-full border text-xs ${typeBadgeClass(m.type)}`}>
                      {m.type}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-3 text-sm text-slate-400">
        <div className="flex items-center gap-2">
          <span>Rows per page:</span>
          <select
            value={pageSize}
            onChange={(e) => { setPageSize(Number(e.target.value)); setPage(0); }}
            className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
          >
            {PAGE_SIZE_OPTIONS.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="mr-2">{startIdx}–{endIdx} of {messages.length}</span>
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 0}
            className="p-1.5 rounded hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent"
            aria-label="Previous page"
          >
            <IconChevronLeft />
          </button>
          {pageButtons.map((p, i) =>
            p === 'ellipsis' ? (
              <span key={`e${i}`} className="px-1 text-slate-600">…</span>
            ) : (
              <button
                key={p}
                onClick={() => goToPage(p)}
                className={`w-7 h-7 rounded text-xs font-medium ${p === currentPage ? 'bg-green-600 text-white' : 'hover:bg-slate-800 text-slate-300'}`}
              >
                {p + 1}
              </button>
            )
          )}
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage >= pageCount - 1}
            className="p-1.5 rounded hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent"
            aria-label="Next page"
          >
            <IconChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
