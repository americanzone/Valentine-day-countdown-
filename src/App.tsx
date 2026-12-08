import { useEffect, useState } from 'react';
import { AdUnit } from './components/AdUnit';
import { AdSenseModal, AdSlotConfig } from './components/AdSenseModal';
import { CountdownHero } from './components/CountdownHero';
import { DatePlannerSection } from './components/DatePlannerSection';
import { LoveNoteStudio } from './components/LoveNoteStudio';
import { MilestonesSection } from './components/MilestonesSection';
import { getCountdownSnapshot } from './utils/countdown';

const DEFAULT_SLOTS: AdSlotConfig = {
  topSlot: '0000000000',
  midSlot: '1111111111',
  bottomSlot: '2222222222',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [timeZoneId, setTimeZoneId] = useState<string>(() =>
    readStorage<string>('valentine_timezone', 'local')
  );
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem('valentine_theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });
  const [isPreviewingToday, setIsPreviewingToday] = useState(false);

  const [completedMilestones, setCompletedMilestones] = useState<string[]>(() =>
    readStorage<string[]>('valentine_milestones', [])
  );
  const [savedIdeas, setSavedIdeas] = useState<string[]>(() =>
    readStorage<string[]>('valentine_saved_ideas', [])
  );
  const [noteRecipient, setNoteRecipient] = useState<string>(() =>
    readStorage<string>('valentine_note_to', '')
  );
  const [noteSender, setNoteSender] = useState<string>(() =>
    readStorage<string>('valentine_note_from', '')
  );
  const [noteMessage, setNoteMessage] = useState<string>(() =>
    readStorage<string>('valentine_note_body', '')
  );

  const [adSlots, setAdSlots] = useState<AdSlotConfig>(() =>
    readStorage<AdSlotConfig>('valentine_adsense_slots', DEFAULT_SLOTS)
  );
  const [showAdGuides, setShowAdGuides] = useState(false);
  const [adModalOpen, setAdModalOpen] = useState(false);

  // Sync live 1-second timer
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Sync dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('valentine_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  // Persist user preferences and planner state
  useEffect(() => {
    try {
      window.localStorage.setItem('valentine_timezone', JSON.stringify(timeZoneId));
      window.localStorage.setItem('valentine_milestones', JSON.stringify(completedMilestones));
      window.localStorage.setItem('valentine_saved_ideas', JSON.stringify(savedIdeas));
      window.localStorage.setItem('valentine_note_to', JSON.stringify(noteRecipient));
      window.localStorage.setItem('valentine_note_from', JSON.stringify(noteSender));
      window.localStorage.setItem('valentine_note_body', JSON.stringify(noteMessage));
      window.localStorage.setItem('valentine_adsense_slots', JSON.stringify(adSlots));
    } catch {
      // Ignore storage errors
    }
  }, [
    timeZoneId,
    completedMilestones,
    savedIdeas,
    noteRecipient,
    noteSender,
    noteMessage,
    adSlots,
  ]);

  const snapshot = getCountdownSnapshot(now, timeZoneId, isPreviewingToday);

  const toggleMilestone = (id: string) => {
    setCompletedMilestones((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSavedIdea = (id: string) => {
    setSavedIdeas((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="no-print border-b border-[#4a0d20]/12 dark:border-[#fbe3e3]/12 bg-[#fbf6f4]/95 dark:bg-[#210710]/95 sticky top-0 z-40 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#countdown"
            className="font-display font-extrabold text-lg tracking-tight text-[#4a0d20] dark:text-[#fbe3e3] whitespace-nowrap shrink-0"
          >
            February 14
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#633240] dark:text-[#dfc0c7]"
          >
            <a
              href="#countdown"
              className="hover:text-[#d93a55] dark:hover:text-[#ff6f86] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Countdown
            </a>
            <a
              href="#milestones"
              className="hover:text-[#d93a55] dark:hover:text-[#ff6f86] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Milestones
            </a>
            <a
              href="#planner"
              className="hover:text-[#d93a55] dark:hover:text-[#ff6f86] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Date Planner
            </a>
            <a
              href="#notes"
              className="hover:text-[#d93a55] dark:hover:text-[#ff6f86] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Love Notes
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsPreviewingToday((prev) => !prev)}
              className="rounded-md bg-[#c92a47] dark:bg-[#ff6f86] px-4 py-2 text-xs font-semibold text-white dark:text-[#210710] hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPreviewingToday ? 'Live Countdown' : 'Preview Feb 14'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8">
        {/* AdSense Slot 1: Top Responsive Leaderboard */}
        <AdUnit
          slotId={adSlots.topSlot}
          label="Top Banner"
          format="horizontal"
          showGuide={showAdGuides}
          className="pt-6 max-w-[728px]"
        />

        <CountdownHero
          snapshot={snapshot}
          timeZoneId={timeZoneId}
          onChangeTimeZone={setTimeZoneId}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          isPreviewingToday={isPreviewingToday}
          onExitPreview={() => setIsPreviewingToday(false)}
        />

        <MilestonesSection
          targetDate={snapshot.targetDate}
          daysRemaining={snapshot.days}
          isValentineToday={snapshot.isValentineToday}
          completedIds={completedMilestones}
          onToggleComplete={toggleMilestone}
        />

        {/* AdSense Slot 2: Mid-Page Responsive Banner */}
        <AdUnit
          slotId={adSlots.midSlot}
          label="Mid-Page Banner"
          format="auto"
          showGuide={showAdGuides}
          className="pt-10 max-w-[728px]"
        />

        <DatePlannerSection savedIds={savedIdeas} onToggleSave={toggleSavedIdea} />

        <LoveNoteStudio
          recipient={noteRecipient}
          sender={noteSender}
          message={noteMessage}
          onChangeRecipient={setNoteRecipient}
          onChangeSender={setNoteSender}
          onChangeMessage={setNoteMessage}
        />

        {/* AdSense Slot 3: Bottom Responsive Banner */}
        <AdUnit
          slotId={adSlots.bottomSlot}
          label="Footer Banner"
          format="auto"
          showGuide={showAdGuides}
          className="pb-10 max-w-[728px]"
        />
      </main>

      <footer className="no-print border-t border-[#4a0d20]/12 dark:border-[#fbe3e3]/12 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#633240] dark:text-[#dfc0c7]">
          <p>
            Counting down to February 14 · Preferences saved locally in your browser.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setAdModalOpen(true)}
              className="font-medium text-[#c92a47] dark:text-[#ff8397] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              AdSense Slot Setup
            </button>
          </div>
        </div>
      </footer>

      <AdSenseModal
        isOpen={adModalOpen}
        onClose={() => setAdModalOpen(false)}
        slots={adSlots}
        onSaveSlots={setAdSlots}
        showGuides={showAdGuides}
        onToggleGuides={() => setShowAdGuides((prev) => !prev)}
      />
    </div>
  );
}
