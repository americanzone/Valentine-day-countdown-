import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export const ADSENSE_CLIENT_ID = 'ca-pub-6781200894899603';

interface AdUnitProps {
  slotId: string;
  label: string;
  format?: 'auto' | 'horizontal' | 'rectangle';
  showGuide?: boolean;
  className?: string;
}

export function AdUnit({
  slotId,
  label,
  format = 'auto',
  showGuide = false,
  className = '',
}: AdUnitProps) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (pushedRef.current) return;
    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or unapproved domains can throw; keep countdown uninterrupted.
    }
  }, [slotId]);

  return (
    <aside
      aria-label={`Advertisement: ${label}`}
      className={`no-print w-full mx-auto ${className}`}
    >
      {showGuide && (
        <div className="mb-2 flex items-center justify-between text-xs text-[#6f3e4b] dark:text-[#caa1aa] font-mono-tabular border border-dashed border-[#4a0d20]/30 dark:border-[#fbe3e3]/25 rounded-md px-3 py-2 bg-[#fff5f1]/70 dark:bg-[#2d0c17]/70">
          <span>AdSense Placement · {label}</span>
          <span>
            {ADSENSE_CLIENT_ID} · Slot {slotId}
          </span>
        </div>
      )}
      <ins
        className="adsbygoogle block w-full overflow-hidden text-center"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
