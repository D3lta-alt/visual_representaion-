// src/popup/components/SearchFilterBar.tsx
import React from 'react';
import { useStore } from '../store';

export function SearchFilterBar() {
  const search = useStore((state) => state.search);
  const setSearch = useStore((state) => state.setSearch);

  return (
    <div className="flex gap-2 items-center">
      <input
        type="text"
        placeholder="Search messages, senders, filenames..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 bg-slate-900 border border-slate-700 rounded-md px-3 py-1.5 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-green-600/50"
      />
      <button
        onClick={() => setSearch('')}
        className="bg-slate-800 hover:bg-slate-700 transition-colors text-slate-300 text-sm px-3 py-1.5 rounded-md"
      >
        Clear
      </button>
    </div>
  );
}
