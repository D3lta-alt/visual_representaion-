import React, { useState } from 'react';
import { ChatMessage } from '../../types/message';
import { ExportManager, ExportFormat } from '../../core/export-manager';
import { IconFileText, IconTable, IconBraces, IconCode, IconFilePdf, IconCopy, IconLock } from '../icons';

const FORMAT_META: { format: ExportFormat; label: string; icon: React.ComponentType<{ className?: string }>; mime: string; accent: string }[] = [
  { format: 'txt', label: 'TXT', icon: IconFileText, mime: 'text/plain', accent: 'text-slate-300' },
  { format: 'csv', label: 'CSV', icon: IconTable, mime: 'text/csv', accent: 'text-green-400' },
  { format: 'json', label: 'JSON', icon: IconBraces, mime: 'application/json', accent: 'text-amber-400' },
  { format: 'html', label: 'HTML', icon: IconCode, mime: 'text/html', accent: 'text-orange-400' },
  { format: 'pdf', label: 'PDF', icon: IconFilePdf, mime: '', accent: 'text-red-400' },
];

export function ExportFormatsPanel({ messages, conversationTitle }: { messages: ChatMessage[]; conversationTitle: string }) {
  const [popupBlocked, setPopupBlocked] = useState(false);

  const handleExport = (format: ExportFormat) => {
    if (format === 'pdf') {
      const opened = ExportManager.exportPdf(messages, conversationTitle);
      setPopupBlocked(!opened);
      return;
    }
    setPopupBlocked(false);
    const meta = FORMAT_META.find((f) => f.format === format)!;
    const content = ExportManager.export(messages, format);
    ExportManager.download(content, `chat-export.${format}`, meta.mime);
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-4">
      <div className="text-xs font-semibold tracking-wide text-slate-500 mb-3">EXPORT FORMATS</div>
      <div className="grid grid-cols-5 gap-2">
        {FORMAT_META.map(({ format, label, icon: Icon, accent }) => (
          <button
            key={format}
            onClick={() => handleExport(format)}
            className="flex flex-col items-center gap-2 py-4 rounded-lg border border-slate-800 hover:border-slate-600 hover:bg-slate-800/50 transition-colors"
          >
            <Icon className={`w-6 h-6 ${accent}`} />
            <span className="text-xs text-slate-300">{label}</span>
          </button>
        ))}
      </div>
      {popupBlocked && (
        <p className="text-xs text-amber-400 mt-3">
          Your browser blocked the PDF print window — allow pop-ups for this page and try again.
        </p>
      )}
      <p className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-4">
        <IconLock className="w-3.5 h-3.5" /> All processing done locally. Your data never leaves your browser.
      </p>
    </div>
  );
}

export function PreviewPanel({ messages }: { messages: ChatMessage[] }) {
  const previewText = ExportManager.toTxt(messages.slice(0, 5));
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(previewText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-4 flex flex-col">
      <div className="text-xs font-semibold tracking-wide text-slate-500 mb-3">
        PREVIEW <span className="text-slate-600 font-normal">(first 5 messages as plain text)</span>
      </div>
      <pre className="text-xs text-slate-300 whitespace-pre-wrap flex-1 overflow-y-auto max-h-48 font-mono">
        {previewText || 'Nothing to preview yet.'}
      </pre>
      <button
        onClick={copy}
        className="mt-3 self-end flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm px-3 py-1.5 rounded-md transition-colors"
      >
        <IconCopy className="w-3.5 h-3.5" /> {copied ? 'Copied!' : 'Copy to Clipboard'}
      </button>
    </div>
  );
}
