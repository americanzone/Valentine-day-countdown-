import { useState } from 'react';
import { Bookmark, Check, Copy } from 'lucide-react';

type IdeaCategory = 'all' | 'dining' | 'adventure' | 'gifts' | 'distance';

interface DateIdea {
  id: string;
  category: Exclude<IdeaCategory, 'all'>;
  categoryLabel: string;
  title: string;
  leadTime: string;
  description: string;
}

const DATE_IDEAS: DateIdea[] = [
  {
    id: 'candlelight-tasting',
    category: 'dining',
    categoryLabel: 'Dining & Cozy',
    title: 'Three-Course Tasting Menu at Home',
    leadTime: 'Shop 2 days ahead',
    description:
      'Skip crowded dining rooms and cook one shared appetizer, handmade pasta or seared scallops, and an espresso dessert by candlelight.',
  },
  {
    id: 'jazz-bistro',
    category: 'dining',
    categoryLabel: 'Dining & Cozy',
    title: 'Corner Table at an Intimate Jazz Bistro',
    leadTime: 'Book 4–6 weeks ahead',
    description:
      'Reserve a late seating after 8:30 PM for a quieter dining room, live acoustic sets, and unhurried conversation.',
  },
  {
    id: 'museum-late-hours',
    category: 'adventure',
    categoryLabel: 'Out & About',
    title: 'Evening Museum Tour & Espresso Walk',
    leadTime: 'Reserve timed tickets 2 weeks ahead',
    description:
      'Visit a gallery during evening hours when crowds thin out, followed by a warm coat walk to a neighborhood café.',
  },
  {
    id: 'sunrise-thermos',
    category: 'adventure',
    categoryLabel: 'Out & About',
    title: 'Sunrise Overlook with Thermos Pour-Over',
    leadTime: 'Prep evening before',
    description:
      'Pack wool blankets, fresh pastries from a local bakery, and hot coffee for a quiet morning before the workday begins.',
  },
  {
    id: 'printed-photobook',
    category: 'gifts',
    categoryLabel: 'Thoughtful Gifts',
    title: 'Linen-Bound Year in Review Photobook',
    leadTime: 'Order 3 weeks ahead',
    description:
      'Curate 24 candid snapshots from the past twelve months with brief handwritten dates and place names beneath each frame.',
  },
  {
    id: 'signature-fragrance',
    category: 'gifts',
    categoryLabel: 'Thoughtful Gifts',
    title: 'Discovery Fragrance Flight & Handwritten Card',
    leadTime: 'Order 10 days ahead',
    description:
      'Pair a curated discovery set of botanical scents with a note explaining which memory each fragrance evokes.',
  },
  {
    id: 'synchronized-cinema',
    category: 'distance',
    categoryLabel: 'Long Distance',
    title: 'Same-Time Cinema & Takeout Delivery',
    leadTime: 'Schedule 3 days ahead',
    description:
      'Order each other’s favorite dinner in your respective cities, press play on the same classic film, and stay on voice chat.',
  },
  {
    id: 'care-parcel',
    category: 'distance',
    categoryLabel: 'Long Distance',
    title: 'Stamped Postcard Bundle & Tea Parcel',
    leadTime: 'Mail 10 days ahead',
    description:
      'Send loose-leaf tea, local chocolates, and three numbered envelopes to open on the morning, afternoon, and evening of Feb 14.',
  },
];

const FILTERS: Array<{ id: IdeaCategory; label: string }> = [
  { id: 'all', label: 'All Ideas' },
  { id: 'dining', label: 'Dining & Cozy' },
  { id: 'adventure', label: 'Out & About' },
  { id: 'gifts', label: 'Thoughtful Gifts' },
  { id: 'distance', label: 'Long Distance' },
];

interface DatePlannerSectionProps {
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export function DatePlannerSection({ savedIds, onToggleSave }: DatePlannerSectionProps) {
  const [filter, setFilter] = useState<IdeaCategory>('all');
  const [copiedPlan, setCopiedPlan] = useState(false);

  const visibleIdeas =
    filter === 'all' ? DATE_IDEAS : DATE_IDEAS.filter((idea) => idea.category === filter);

  const savedIdeas = DATE_IDEAS.filter((idea) => savedIds.includes(idea.id));

  const handleCopySavedPlan = async () => {
    if (savedIdeas.length === 0) return;
    const summary = savedIdeas
      .map((item, idx) => `${idx + 1}. ${item.title} (${item.leadTime})`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(`Valentine's Day Plan:\n${summary}`);
      setCopiedPlan(true);
      window.setTimeout(() => setCopiedPlan(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <section
      id="planner"
      className="py-12 md:py-16 border-b border-[#4a0d20]/12 dark:border-[#fbe3e3]/12"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#4a0d20] dark:text-[#fbe3e3] text-balance">
              Date Ideas & Gift Guide
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-[#633240] dark:text-[#dfc0c7]">
              Bookmark ideas that fit your evening and build a simple, low-stress itinerary.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#4a0d20]/12 dark:border-[#fbe3e3]/15 bg-[#f4e7e3] dark:bg-[#2d0c17] p-1">
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#fffaf8] dark:bg-[#431525] text-[#4a0d20] dark:text-[#fbe3e3] shadow-xs'
                      : 'text-[#6e3d4b] dark:text-[#cfaab3] hover:text-[#4a0d20] dark:hover:text-[#fbe3e3]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleIdeas.map((idea) => {
            const isSaved = savedIds.includes(idea.id);
            return (
              <article
                key={idea.id}
                className="flex flex-col justify-between rounded-lg border border-[#4a0d20]/15 dark:border-[#fbe3e3]/15 bg-[#fff5f1] dark:bg-[#2d0c17] p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6e3d4b] dark:text-[#cfaab3]">
                    <span>{idea.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{idea.leadTime}</span>
                  </div>
                  <h3 className="mt-2 font-display font-bold text-xl text-[#4a0d20] dark:text-[#fbe3e3]">
                    {idea.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5e2a38] dark:text-[#dfc0c7]">
                    {idea.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#4a0d20]/10 dark:border-[#fbe3e3]/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onToggleSave(idea.id)}
                    className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSaved
                        ? 'bg-[#c92a47] dark:bg-[#ff6f86] text-white dark:text-[#210710]'
                        : 'border border-[#4a0d20]/20 dark:border-[#fbe3e3]/20 text-[#4a0d20] dark:text-[#fbe3e3] hover:bg-[#4a0d20]/5 dark:hover:bg-[#fbe3e3]/10'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Saved to Plan</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-3.5 w-3.5" />
                        <span>Save to Plan</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {savedIdeas.length > 0 && (
          <div className="mt-6 rounded-lg border border-[#4a0d20]/15 dark:border-[#fbe3e3]/15 bg-[#fffaf8] dark:bg-[#2a0a15] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-display font-bold text-base text-[#4a0d20] dark:text-[#fbe3e3]">
                Your Saved Plan ({savedIdeas.length})
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#633240] dark:text-[#dfc0c7]">
                {savedIdeas.map((s) => s.title).join(' · ')}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopySavedPlan}
              className="inline-flex items-center gap-2 rounded-md border border-[#4a0d20]/20 dark:border-[#fbe3e3]/20 bg-[#fff5f1] dark:bg-[#3a1220] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 hover:bg-[#f7dcdc] dark:hover:bg-[#4a1829] transition-colors cursor-pointer"
            >
              {copiedPlan ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedPlan ? 'Copied Itinerary' : 'Copy Plan'}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
