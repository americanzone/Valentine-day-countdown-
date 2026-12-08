import { useState } from 'react';
import { Check, Copy, Eye, EyeOff, X } from 'lucide-react';
import { ADSENSE_CLIENT_ID } from './AdUnit';

export interface AdSlotConfig {
  topSlot: string;
  midSlot: string;
  bottomSlot: string;
}

interface AdSenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  slots: AdSlotConfig;
  onSaveSlots: (next: AdSlotConfig) => void;
  showGuides: boolean;
  onToggleGuides: () => void;
}

export function AdSenseModal({
  isOpen,
  onClose,
  slots,
  onSaveSlots,
  showGuides,
  onToggleGuides,
}: AdSenseModalProps) {
  const [draft, setDraft] = useState<AdSlotConfig>(slots);
  const [copiedHead, setCopiedHead] = useState(false);

  if (!isOpen) return null;

  const headSnippet = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}"\n     crossorigin="anonymous"></script>`;

  const handleCopyHead = async () => {
    try {
      await navigator.clipboard.writeText(headSnippet);
      setCopiedHead(true);
      window.setTimeout(() => setCopiedHead(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSlots({
      topSlot: draft.topSlot.trim() || '0000000000',
      midSlot: draft.midSlot.trim() || '1111111111',
      bottomSlot: draft.bottomSlot.trim() || '2222222222',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 py-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="adsense-modal-title"
    >
      <div className="w-full max-w-xl rounded-lg border border-[#4a0d20]/20 dark:border-[#fbe3e3]/20 bg-[#fffaf8] dark:bg-[#2a0a15] p-6 shadow-xl text-[#3d0c1b] dark:text-[#f9e6e6]">
        <div className="flex items-start justify-between gap-4 border-b border-[#4a0d20]/10 dark:border-[#fbe3e3]/10 pb-4">
          <div>
            <h2 id="adsense-modal-title" className="font-display text-xl font-bold tracking-tight">
              Google AdSense Configuration
            </h2>
            <p className="mt-1 text-sm text-[#6b3c49] dark:text-[#d6aeb7]">
              Publisher ID <span className="font-mono-tabular font-medium">{ADSENSE_CLIENT_ID}</span> and <span className="font-mono-tabular font-medium">/ads.txt</span> are configured for <span className="font-medium">americanzone.github.io</span>.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AdSense settings"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#4a0d20]/15 dark:border-[#fbe3e3]/15 hover:bg-[#4a0d20]/5 dark:hover:bg-[#fbe3e3]/10 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-medium text-[#6b3c49] dark:text-[#d6aeb7]">
                Head Script (Already Installed)
              </span>
              <button
                type="button"
                onClick={handleCopyHead}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#b92944] dark:text-[#ff8397] hover:underline cursor-pointer"
              >
                {copiedHead ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedHead ? 'Copied' : 'Copy snippet'}</span>
              </button>
            </div>
            <pre className="overflow-x-auto rounded-md border border-[#4a0d20]/15 dark:border-[#fbe3e3]/15 bg-[#f7eae6] dark:bg-[#1e060e] p-3 text-xs font-mono-tabular text-[#4a0d20] dark:text-[#f7dcdc]">
              {headSnippet}
            </pre>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="block">
                <span className="block text-xs font-medium text-[#6b3c49] dark:text-[#d6aeb7] mb-1">
                  Top Banner Slot ID
                </span>
                <input
                  type="text"
                  value={draft.topSlot}
                  onChange={(e) => setDraft({ ...draft, topSlot: e.target.value })}
                  placeholder="0000000000"
                  className="w-full rounded-md border border-[#4a0d20]/20 dark:border-[#fbe3e3]/20 bg-white dark:bg-[#1c050d] px-3 py-2 text-sm font-mono-tabular focus:outline-2 focus:outline-[#d93a55]"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-medium text-[#6b3c49] dark:text-[#d6aeb7] mb-1">
                  Mid-Page Slot ID
                </span>
                <input
                  type="text"
                  value={draft.midSlot}
                  onChange={(e) => setDraft({ ...draft, midSlot: e.target.value })}
                  placeholder="1111111111"
                  className="w-full rounded-md border border-[#4a0d20]/20 dark:border-[#fbe3e3]/20 bg-white dark:bg-[#1c050d] px-3 py-2 text-sm font-mono-tabular focus:outline-2 focus:outline-[#d93a55]"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-medium text-[#6b3c49] dark:text-[#d6aeb7] mb-1">
                  Footer Banner Slot ID
                </span>
                <input
                  type="text"
                  value={draft.bottomSlot}
                  onChange={(e) => setDraft({ ...draft, bottomSlot: e.target.value })}
                  placeholder="2222222222"
                  className="w-full rounded-md border border-[#4a0d20]/20 dark:border-[#fbe3e3]/20 bg-white dark:bg-[#1c050d] px-3 py-2 text-sm font-mono-tabular focus:outline-2 focus:outline-[#d93a55]"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#4a0d20]/10 dark:border-[#fbe3e3]/10">
              <button
                type="button"
                onClick={onToggleGuides}
                className="inline-flex items-center gap-2 rounded-md border border-[#4a0d20]/20 dark:border-[#fbe3e3]/20 px-3.5 py-2 text-xs font-medium hover:bg-[#4a0d20]/5 dark:hover:bg-[#fbe3e3]/10 transition-colors cursor-pointer"
              >
                {showGuides ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showGuides ? 'Hide Placement Guides' : 'Show Placement Guides'}</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md px-4 py-2 text-sm font-medium text-[#6b3c49] dark:text-[#d6aeb7] hover:bg-[#4a0d20]/5 dark:hover:bg-[#fbe3e3]/10 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#c92a47] dark:bg-[#ff6f86] px-4 py-2 text-sm font-semibold text-white dark:text-[#210710] hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Save Slot IDs
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
