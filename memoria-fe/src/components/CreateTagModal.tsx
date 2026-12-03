import { type SubmitEvent, useState } from 'react';
import type { CreateTagPayload } from '../api/tags';

const PRESET_COLORS = [
  '#3b82f6', // blue
  '#10b981', // emerald
  '#f59e0b', // amber
  '#8b5cf6', // violet
  '#ef4444', // red
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#64748b', // slate
];

interface CreateTagModalProps {
  isOpen: boolean;
  isSubmitting: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (payload: CreateTagPayload) => Promise<void>;
}

export function CreateTagModal({
  isOpen,
  isSubmitting,
  error,
  onClose,
  onSubmit,
}: CreateTagModalProps) {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#3b82f6');

  if (!isOpen) return null;

  const trimmedName = name.trim();

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trimmedName || isSubmitting) return;

    await onSubmit({
      name: trimmedName,
      color,
    });
    setName('');
    setColor('#3b82f6');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-lg font-semibold text-slate-900">New Tag</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="tag-name"
              className="block text-sm font-medium text-slate-700"
            >
              Name
            </label>
            <input
              id="tag-name"
              type="text"
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. English"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Color
            </label>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {PRESET_COLORS.map((hex) => {
                const selected = color.toLowerCase() === hex.toLowerCase();
                return (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setColor(hex)}
                    style={{ backgroundColor: hex }}
                    aria-label={`Select color ${hex}`}
                    className={`h-7 w-7 rounded-full transition ${
                      selected
                        ? 'scale-110 ring-2 ring-indigo-600 ring-offset-2'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  />
                );
              })}

              <label className="ml-1 flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-mono text-slate-600 hover:bg-slate-50">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
                />
                {color}
              </label>
            </div>
          </div>

          {/* Live Preview */}
          <div className="rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5">
            <span className="text-xs text-slate-400">Preview</span>
            <div className="mt-1">
              <span
                className="inline-flex items-center rounded-md px-2.5 py-0.5 text-sm font-medium"
                style={{
                  backgroundColor: `${color}18`,
                  color,
                }}
              >
                #{trimmedName || 'tag-name'}
              </span>
            </div>
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-700">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!trimmedName || isSubmitting}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-indigo-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Creating...' : 'Create Tag'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
