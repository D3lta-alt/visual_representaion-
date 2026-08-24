import React from 'react';
import { IconSettings } from '../icons';

export function SettingsTab() {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-8 flex flex-col items-center text-center max-w-md mx-auto mt-8">
      <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-green-400 mb-4">
        <IconSettings />
      </div>
      <h3 className="text-slate-100 font-medium mb-1">Extraction settings</h3>
      <p className="text-sm text-slate-500 mb-5">
        Selector overrides, Element Inspector, and scroll timing live in the extension's Options page
        so they stay in one place.
      </p>
      <button
        onClick={() => chrome.runtime.openOptionsPage()}
        className="bg-green-600 hover:bg-green-500 text-white font-medium px-4 py-2 rounded-md transition-colors"
      >
        Open Options
      </button>
    </div>
  );
}
