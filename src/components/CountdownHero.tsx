import { useState } from 'react';
import { Globe, Moon, RotateCcw, Sun } from 'lucide-react';
import {
  CountdownSnapshot,
  padTwo,
  TIMEZONE_OPTIONS,
} from '../utils/countdown';

type DisplayMode = 'standard' | 'hours' | 'minutes' | 'heartbeats';

interface CountdownHeroProps {
  snapshot: CountdownSnapshot;
  timeZoneId: string;
  onChangeTimeZone: (tz: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  isPreviewingToday: boolean;
  onExitPreview: () => void;
}

export function CountdownHero({
  snapshot,
  timeZoneId,
  onChangeTimeZone,
  isDark,
  onToggleTheme,
  isPreviewingToday,
  onExitPreview,
}: CountdownHeroProps) {
  const [displayMode, setDisplayMode] = useState<DisplayMode>('standard');

  return (
    <section
      id="countdown"
      className="pt-8 pb-12 md:pt-12 md:pb-16 border-b border-[#4a0d20]/12 dark:border-[#fbe3e3]/12"
    >
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center justify-center mb-5">
          <svg
            className="w-12 h-12 md:w-14 md:h-14 fill-[#d93a55] dark:fill-[#ff6f86] animate-heart-beat"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.5 6.4 4.5c2.1 0 3.9 1.2 5.6 3.3 1.7-2.1 3.5-3.3 5.6-3.3 3.7 0 5.5 3.9 4 7.3C19.5 16.4 12 21 12 21z" />
          </svg>
        </div>

        {snapshot.isValentineToday ? (
          <div className="py-6">
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight text-[#d93a55] dark:text-[#ff6f86] text-balance">
              Happy Valentine’s Day!
            </h1>
            <p className="mt-4 mx-auto max-w-xl text-base md:text-lg italic text-[#5e2a38] dark:text-[#e6c5cc]">
              February 14 has arrived. Step away from the clock, share the card you wrote, and savor the evening.
            </p>
            {isPreviewingToday && (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={onExitPreview}
                  className="inline-flex items-center gap-2 rounded-md border border-[#4a0d20]/25 dark:border-[#fbe3e3]/25 bg-[#fff5f1] dark:bg-[#3a1220] px-5 py-2.5 text-sm font-medium hover:bg-[#f7dcdc] dark:hover:bg-[#4c192b] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Return to Live Countdown</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.05] text-[#4a0d20] dark:text-[#fbe3e3] text-balance">
              Days until Valentine’s Day
            </h1>
            <p className="mt-3 mx-auto max-w-xl text-base md:text-lg italic text-[#633240] dark:text-[#dfc0c7]">
              Time to plan the dinner, write the card, and book the table.
            </p>

            {/* Interactive Display Mode Segmented Control */}
            <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-1 rounded-lg border border-[#4a0d20]/12 dark:border-[#fbe3e3]/15 bg-[#f4e7e3] dark:bg-[#2d0c17] p-1">
              {(
                [
                  { id: 'standard', label: 'Days · Hrs · Min · Sec' },
                  { id: 'hours', label: 'Total Hours' },
                  { id: 'minutes', label: 'Total Minutes' },
                  { id: 'heartbeats', label: 'Heartbeats' },
                ] as const
              ).map((tab) => {
                const active = displayMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDisplayMode(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

            {/* Dominant Countdown Clock */}
            <div className="mt-6" role="timer" aria-live="off">
              {displayMode === 'standard' ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
                  {[
                    { value: padTwo(snapshot.days), label: 'Days' },
                    { value: padTwo(snapshot.hours), label: 'Hours' },
                    { value: padTwo(snapshot.minutes), label: 'Minutes' },
                    { value: padTwo(snapshot.seconds), label: 'Seconds' },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-lg border-2 border-[#4a0d20] dark:border-[#fbe3e3]/70 bg-[#fff5f1] dark:bg-[#330f1c] px-3 py-6 sm:py-8 md:py-10"
                    >
                      <span className="block font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-none font-mono-tabular text-[#d93a55] dark:text-[#ff6f86]">
                        {unit.value}
                      </span>
                      <span className="mt-3 block text-sm sm:text-base text-[#4a0d20] dark:text-[#fbe3e3]">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mx-auto max-w-2xl rounded-lg border-2 border-[#4a0d20] dark:border-[#fbe3e3]/70 bg-[#fff5f1] dark:bg-[#330f1c] px-6 py-10 sm:py-12">
                  <span className="block font-display font-extrabold text-5xl sm:text-7xl leading-none font-mono-tabular text-[#d93a55] dark:text-[#ff6f86]">
                    {displayMode === 'hours' && snapshot.totalHours.toLocaleString()}
                    {displayMode === 'minutes' && snapshot.totalMinutes.toLocaleString()}
                    {displayMode === 'heartbeats' && snapshot.heartbeatsEstimate.toLocaleString()}
                  </span>
                  <span className="mt-3 block text-base text-[#4a0d20] dark:text-[#fbe3e3]">
                    {displayMode === 'hours' && 'Hours remaining until midnight on February 14'}
                    {displayMode === 'minutes' && 'Minutes remaining until midnight on February 14'}
                    {displayMode === 'heartbeats' &&
                      'Estimated heartbeats until February 14 (at 72 bpm)'}
                  </span>
                </div>
              )}
            </div>
          </>
        )}

        {/* Year Progress & Target Date Bar */}
        <div className="mt-8 mx-auto max-w-2xl">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#56664f] dark:text-[#a9b8a4]">
            <span className="italic">{snapshot.formattedTargetDate}</span>
            <span className="font-mono-tabular">
              {snapshot.yearProgressPercent}% of annual cycle elapsed
            </span>
          </div>
          <div
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#4a0d20]/10 dark:bg-[#fbe3e3]/12"
            role="progressbar"
            aria-valuenow={Math.round(snapshot.yearProgressPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Annual progress toward Valentine's Day"
          >
            <div
              className="h-full bg-[#d93a55] dark:bg-[#ff6f86] transition-all duration-300"
              style={{ width: `${snapshot.yearProgressPercent}%` }}
            />
          </div>
        </div>

        {/* Hero Utility Controls: Timezone & Theme */}
        <div className="no-print mt-6 flex flex-wrap items-center justify-center gap-3">
          <label className="inline-flex items-center gap-2 rounded-md border border-[#4a0d20]/18 dark:border-[#fbe3e3]/18 bg-[#fffaf8] dark:bg-[#2d0c17] px-3 py-2 text-xs sm:text-sm">
            <Globe className="h-4 w-4 text-[#d93a55] dark:text-[#ff6f86] shrink-0" />
            <span className="sr-only">Countdown timezone</span>
            <select
              value={timeZoneId}
              onChange={(e) => onChangeTimeZone(e.target.value)}
              className="bg-transparent font-medium text-[#4a0d20] dark:text-[#fbe3e3] focus:outline-none cursor-pointer"
            >
              {TIMEZONE_OPTIONS.map((tz) => (
                <option
                  key={tz.id}
                  value={tz.id}
                  className="bg-[#fffaf8] dark:bg-[#2a0a15] text-[#4a0d20] dark:text-[#fbe3e3]"
                >
                  {tz.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-2 rounded-md border border-[#4a0d20]/18 dark:border-[#fbe3e3]/18 bg-[#fffaf8] dark:bg-[#2d0c17] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#4a0d20] dark:text-[#fbe3e3] hover:bg-[#f7eae6] dark:hover:bg-[#3d1322] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4 text-[#ff6f86]" /> : <Moon className="h-4 w-4 text-[#d93a55]" />}
            <span>{isDark ? 'Light Paper' : 'Evening Velvet'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
