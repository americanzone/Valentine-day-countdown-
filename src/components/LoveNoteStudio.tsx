import { useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';

interface Epigraph {
  id: string;
  author: string;
  line: string;
}

const EPIGRAPHS: Epigraph[] = [
  {
    id: 'neruda',
    author: 'Pablo Neruda',
    line: 'I love you without knowing how, or when, or from where.',
  },
  {
    id: 'browning',
    author: 'Elizabeth Barrett Browning',
    line: 'I love thee with the breath, smiles, tears, of all my life.',
  },
  {
    id: 'rilke',
    author: 'Rainer Maria Rilke',
    line: 'For one human being to love another: that is perhaps the most difficult of all our tasks, the work for which all other work is but preparation.',
  },
  {
    id: 'austen',
    author: 'Jane Austen',
    line: 'You have bewitched me, body and soul, and I love, I love, I love you.',
  },
];

type PaperTone = 'blush' | 'alabaster' | 'oxblood';

interface LoveNoteStudioProps {
  recipient: string;
  sender: string;
  message: string;
  onChangeRecipient: (val: string) => void;
  onChangeSender: (val: string) => void;
  onChangeMessage: (val: string) => void;
}

export function LoveNoteStudio({
  recipient,
  sender,
  message,
  onChangeRecipient,
  onChangeSender,
  onChangeMessage,
}: LoveNoteStudioProps) {
  const [paperTone, setPaperTone] = useState<PaperTone>('blush');
  const [copiedNote, setCopiedNote] = useState(false);

  const cardSurfaceClass =
    paperTone === 'blush'
      ? 'bg-[#fff5f1] text-[#4a0d20] border-[#4a0d20]/25'
      : paperTone === 'alabaster'
        ? 'bg-[#fdfcf9] text-[#1c1917] border-[#1c1917]/20'
        : 'bg-[#4a0d20] text-[#fbe3e3] border-[#fbe3e3]/25';

  const mutedTextClass =
    paperTone === 'oxblood' ? 'text-[#e9bfc6]' : 'text-[#734250]';

  const handleCopyText = async () => {
    const fullText = `${recipient ? `Dear ${recipient},\n\n` : ''}${message}${sender ? `\n\nAlways,\n${sender}` : ''}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedNote(true);
      window.setTimeout(() => setCopiedNote(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <section id="notes" className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#4a0d20] dark:text-[#fbe3e3] text-balance">
            Valentine Card Studio
          </h2>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-[#633240] dark:text-[#dfc0c7]">
            Draft a note before the countdown hits zero. Choose a literary opening, preview it on stationery, and print or copy it.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Column */}
          <div className="no-print lg:col-span-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-xs font-medium text-[#633240] dark:text-[#dfc0c7] mb-1">
                    To
                  </span>
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => onChangeRecipient(e.target.value)}
                    placeholder="Clara"
                    maxLength={40}
                    className="w-full rounded-md border border-[#4a0d20]/20 dark:border-[#fbe3e3]/20 bg-[#fffaf8] dark:bg-[#2d0c17] px-3 py-2 text-sm text-[#4a0d20] dark:text-[#fbe3e3] focus:outline-2 focus:outline-[#d93a55]"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium text-[#633240] dark:text-[#dfc0c7] mb-1">
                    From
                  </span>
                  <input
                    type="text"
                    value={sender}
                    onChange={(e) => onChangeSender(e.target.value)}
                    placeholder="Julian"
                    maxLength={40}
                    className="w-full rounded-md border border-[#4a0d20]/20 dark:border-[#fbe3e3]/20 bg-[#fffaf8] dark:bg-[#2d0c17] px-3 py-2 text-sm text-[#4a0d20] dark:text-[#fbe3e3] focus:outline-2 focus:outline-[#d93a55]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-medium text-[#633240] dark:text-[#dfc0c7] mb-1">
                  Your Message
                </span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => onChangeMessage(e.target.value)}
                  placeholder="Write something memorable for February 14..."
                  maxLength={320}
                  className="w-full rounded-md border border-[#4a0d20]/20 dark:border-[#fbe3e3]/20 bg-[#fffaf8] dark:bg-[#2d0c17] px-3 py-2.5 text-sm leading-relaxed text-[#4a0d20] dark:text-[#fbe3e3] focus:outline-2 focus:outline-[#d93a55]"
                />
              </label>

              <div>
                <span className="block text-xs font-medium text-[#633240] dark:text-[#dfc0c7] mb-2">
                  Insert Literary Line
                </span>
                <div className="flex flex-wrap gap-2">
                  {EPIGRAPHS.map((quote) => (
                    <button
                      key={quote.id}
                      type="button"
                      onClick={() => onChangeMessage(quote.line)}
                      className="rounded-md border border-[#4a0d20]/18 dark:border-[#fbe3e3]/18 bg-[#fff5f1] dark:bg-[#2d0c17] px-3 py-1.5 text-xs font-medium text-[#4a0d20] dark:text-[#fbe3e3] hover:bg-[#f7dcdc] dark:hover:bg-[#3e1422] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {quote.author}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#633240] dark:text-[#dfc0c7] mb-2">
                  Stationery Tone
                </span>
                <div className="inline-flex items-center gap-1 rounded-lg border border-[#4a0d20]/12 dark:border-[#fbe3e3]/15 bg-[#f4e7e3] dark:bg-[#2d0c17] p-1">
                  {(
                    [
                      { id: 'blush', label: 'Blush Linen' },
                      { id: 'alabaster', label: 'Alabaster' },
                      { id: 'oxblood', label: 'Deep Oxblood' },
                    ] as const
                  ).map((tone) => (
                    <button
                      key={tone.id}
                      type="button"
                      onClick={() => setPaperTone(tone.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        paperTone === tone.id
                          ? 'bg-[#fffaf8] dark:bg-[#431525] text-[#4a0d20] dark:text-[#fbe3e3] shadow-xs'
                          : 'text-[#6e3d4b] dark:text-[#cfaab3] hover:text-[#4a0d20] dark:hover:text-[#fbe3e3]'
                      }`}
                    >
                      {tone.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyText}
                className="inline-flex items-center gap-2 rounded-md border border-[#4a0d20]/20 dark:border-[#fbe3e3]/20 bg-[#fffaf8] dark:bg-[#2d0c17] px-4 py-2.5 text-xs font-medium text-[#4a0d20] dark:text-[#fbe3e3] hover:bg-[#f7eae6] dark:hover:bg-[#3d1322] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedNote ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copiedNote ? 'Copied Note' : 'Copy Text'}</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-md bg-[#c92a47] dark:bg-[#ff6f86] px-4 py-2.5 text-xs font-semibold text-white dark:text-[#210710] hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                <span>Print Card</span>
              </button>
            </div>
          </div>

          {/* Stationery Preview Column */}
          <div className="lg:col-span-7 flex">
            <div
              className={`w-full rounded-lg border-2 p-8 sm:p-12 flex flex-col justify-between min-h-[340px] transition-colors ${cardSurfaceClass}`}
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-widest opacity-75">
                <span>February 14</span>
                <svg className="w-5 h-5 fill-[#d93a55]" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.5 6.4 4.5c2.1 0 3.9 1.2 5.6 3.3 1.7-2.1 3.5-3.3 5.6-3.3 3.7 0 5.5 3.9 4 7.3C19.5 16.4 12 21 12 21z" />
                </svg>
              </div>

              <div className="my-8">
                <p className={`text-sm italic mb-3 ${mutedTextClass}`}>
                  {recipient.trim() ? `Dearest ${recipient.trim()},` : 'Dearest,'}
                </p>
                <p className="font-serif-editorial text-xl sm:text-2xl leading-relaxed text-balance">
                  {message.trim() ||
                    'Here is to every quiet morning, shared table, and unhurried evening still ahead of us.'}
                </p>
              </div>

              <div className="pt-4 border-t border-current/15 flex items-center justify-between text-sm">
                <span className="italic">
                  {sender.trim() ? `Always, ${sender.trim()}` : 'Always yours'}
                </span>
                <span className="text-xs opacity-70">Valentine’s Day</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
