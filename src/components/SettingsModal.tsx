import React from 'react';
import { X, Settings as SettingsIcon, Moon, Sun, Type, Save } from 'lucide-react';
import { AppSettings } from '../types';

interface SettingsModalProps {
  settings: AppSettings;
  onClose: () => void;
  onUpdate: (settings: AppSettings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onClose,
  onUpdate
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SettingsIcon className="text-zinc-400" size={20} />
            <h2 className="text-xl font-bold text-zinc-800">Settings</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
            <X size={20} className="text-zinc-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Theme */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-zinc-700 flex items-center gap-2">
              <Sun size={16} /> Appearance
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onUpdate({ ...settings, theme: 'light' })}
                className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-all ${
                  settings.theme === 'light' ? 'bg-orange-50 border-orange-500 text-orange-700' : 'bg-zinc-50 border-zinc-200 text-zinc-500'
                }`}
              >
                <Sun size={18} /> Light
              </button>
              <button
                onClick={() => onUpdate({ ...settings, theme: 'dark' })}
                className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-all ${
                  settings.theme === 'dark' ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-500'
                }`}
              >
                <Moon size={18} /> Dark
              </button>
            </div>
          </div>

          {/* Font Size */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-zinc-700 flex items-center gap-2">
              <Type size={16} /> Font Size
            </label>
            <div className="flex gap-2">
              {(['small', 'medium', 'large'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => onUpdate({ ...settings, fontSize: size })}
                  className={`flex-1 p-2 rounded-lg border text-sm capitalize transition-all ${
                    settings.fontSize === size ? 'bg-orange-50 border-orange-500 text-orange-700' : 'bg-zinc-50 border-zinc-200 text-zinc-500'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Auto Save */}
          <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
            <div className="flex items-center gap-3">
              <Save size={20} className="text-zinc-400" />
              <div>
                <p className="text-sm font-semibold text-zinc-800">Auto-save chats</p>
                <p className="text-xs text-zinc-500">Keep history synced automatically</p>
              </div>
            </div>
            <button
              onClick={() => onUpdate({ ...settings, autoSave: !settings.autoSave })}
              className={`w-12 h-6 rounded-full transition-all relative ${
                settings.autoSave ? 'bg-orange-500' : 'bg-zinc-300'
              }`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                settings.autoSave ? 'left-7' : 'left-1'
              }`} />
            </button>
          </div>
        </div>

        <div className="p-6 bg-zinc-50 border-t border-zinc-100">
          <button
            onClick={onClose}
            className="w-full py-3 bg-zinc-800 text-white rounded-xl font-semibold hover:bg-zinc-900 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
