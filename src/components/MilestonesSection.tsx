import { Check } from 'lucide-react';

interface MilestoneItem {
  id: string;
  daysBefore: number;
  title: string;
  guidance: string;
}

const MILESTONES: MilestoneItem[] = [
  {
    id: 'travel-reservations',
    daysBefore: 60,
    title: 'Reserve Dinner Tables & Weekend Stays',
    guidance: 'Popular dining rooms and boutique hotels fill Valentine’s weekend calendars two months out.',
  },
  {
    id: 'custom-gifts',
    daysBefore: 30,
    title: 'Order Custom or Engraved Keepsakes',
    guidance: 'Allow ample studio lead time for monogrammed leather, framed prints, or bespoke jewelry.',
  },
  {
    id: 'florist-order',
    daysBefore: 14,
    title: 'Confirm Florist Pre-Order',
    guidance: 'Lock in seasonal stems—ranunculus, garden roses, or anemones—before February delivery surcharges.',
  },
  {
    id: 'letter-playlist',
    daysBefore: 7,
    title: 'Write the Card & Curate Evening Music',
    guidance: 'Draft a thoughtful handwritten note on heavy stationery and cue an uninterrupted dinner playlist.',
  },
  {
    id: 'final-confirm',
    daysBefore: 1,
    title: 'Confirm Times, Dress Code & Gift Wrapping',
    guidance: 'Re-verify reservation times, pick up wine or chocolates, and finish wrapping before evening.',
  },
  {
    id: 'feb-14',
    daysBefore: 0,
    title: 'February 14 — Valentine’s Day',
    guidance: 'Put the phone away, exchange notes, and enjoy the celebration you planned ahead.',
  },
];

interface MilestonesSectionProps {
  targetDate: Date;
  daysRemaining: number;
  isValentineToday: boolean;
  completedIds: string[];
  onToggleComplete: (id: string) => void;
}

function formatMilestoneDate(targetDate: Date, daysBefore: number): string {
  const d = new Date(targetDate.getTime() - daysBefore * 86400000);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function MilestonesSection({
  targetDate,
  daysRemaining,
  isValentineToday,
  completedIds,
  onToggleComplete,
}: MilestonesSectionProps) {
  const completedCount = completedIds.length;

  return (
    <section
      id="milestones"
      className="py-12 md:py-16 border-b border-[#4a0d20]/12 dark:border-[#fbe3e3]/12"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#4a0d20] dark:text-[#fbe3e3] text-balance">
              Planning Milestones
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-[#633240] dark:text-[#dfc0c7]">
              Key dates ahead of February 14 so nothing feels rushed at the last minute. Your checklist stays saved in this browser.
            </p>
          </div>
          <p className="text-xs sm:text-sm font-mono-tabular text-[#56664f] dark:text-[#a9b8a4] whitespace-nowrap shrink-0">
            {completedCount} of {MILESTONES.length} completed
          </p>
        </div>

        <div className="divide-y divide-[#4a0d20]/12 dark:divide-[#fbe3e3]/12 border-t border-b border-[#4a0d20]/12 dark:border-[#fbe3e3]/12">
          {MILESTONES.map((item) => {
            const isChecked = completedIds.includes(item.id);
            const milestoneDate = formatMilestoneDate(targetDate, item.daysBefore);
            const isActiveWindow =
              !isValentineToday &&
              daysRemaining <= item.daysBefore + 7 &&
              daysRemaining >= item.daysBefore;
            const statusText = isChecked
              ? 'Checked off'
              : isValentineToday && item.daysBefore === 0
                ? 'Today'
                : daysRemaining < item.daysBefore
                  ? 'Window passed'
                  : isActiveWindow
                    ? 'Focus now'
                    : `In ${Math.max(0, daysRemaining - item.daysBefore)} days`;

            return (
              <div
                key={item.id}
                className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    aria-label={`Mark "${item.title}" as completed`}
                    onClick={() => onToggleComplete(item.id)}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border transition-colors cursor-pointer ${
                      isChecked
                        ? 'border-[#d93a55] bg-[#d93a55] dark:border-[#ff6f86] dark:bg-[#ff6f86] text-white dark:text-[#210710]'
                        : 'border-[#4a0d20]/35 dark:border-[#fbe3e3]/35 bg-[#fffaf8] dark:bg-[#2d0c17] hover:border-[#d93a55] dark:hover:border-[#ff6f86]'
                    }`}
                  >
                    {isChecked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                  </button>

                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6e3d4b] dark:text-[#cfaab3]">
                      <span className="font-mono-tabular font-medium">{milestoneDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {item.daysBefore === 0 ? 'Valentine’s Day' : `${item.daysBefore} days prior`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          isActiveWindow && !isChecked
                            ? 'font-semibold text-[#c92a47] dark:text-[#ff6f86]'
                            : ''
                        }
                      >
                        {statusText}
                      </span>
                    </div>
                    <h3
                      className={`mt-1 font-display font-bold text-lg text-[#4a0d20] dark:text-[#fbe3e3] ${
                        isChecked ? 'line-through opacity-65' : ''
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#633240] dark:text-[#dfc0c7] max-w-2xl">
                      {item.guidance}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
