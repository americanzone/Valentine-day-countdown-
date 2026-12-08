export interface TimezoneOption {
  id: string;
  label: string;
  shortLabel: string;
}

export const TIMEZONE_OPTIONS: TimezoneOption[] = [
  { id: 'local', label: 'Your Local Time', shortLabel: 'Local' },
  { id: 'America/New_York', label: 'New York (ET)', shortLabel: 'ET' },
  { id: 'Europe/London', label: 'London (GMT/BST)', shortLabel: 'London' },
  { id: 'Europe/Paris', label: 'Paris (CET)', shortLabel: 'Paris' },
  { id: 'Asia/Tokyo', label: 'Tokyo (JST)', shortLabel: 'Tokyo' },
  { id: 'UTC', label: 'UTC', shortLabel: 'UTC' },
];

export interface CountdownSnapshot {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  totalHours: number;
  totalMinutes: number;
  heartbeatsEstimate: number;
  isValentineToday: boolean;
  targetYear: number;
  targetDate: Date;
  formattedTargetDate: string;
  yearProgressPercent: number;
}

function getZonedParts(date: Date, timeZone: string) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
  });
  const parts = formatter.formatToParts(date);
  const lookup: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      lookup[part.type] = Number(part.value);
    }
  }
  const hour = lookup.hour === 24 ? 0 : lookup.hour;
  return {
    year: lookup.year,
    month: lookup.month,
    day: lookup.day,
    hour,
    minute: lookup.minute,
    second: lookup.second,
  };
}

/**
 * Computes the UTC Date representing midnight (00:00:00) on month/day in the given IANA timezone.
 */
function zonedMidnightToUtc(year: number, month: number, day: number, timeZone: string): Date {
  // Initial guess: UTC midnight for that calendar date
  const utcGuess = Date.UTC(year, month - 1, day, 0, 0, 0);
  const guessDate = new Date(utcGuess);
  const zoned = getZonedParts(guessDate, timeZone);

  // Difference between the zoned clock reading and desired midnight
  const zonedAsUtc = Date.UTC(
    zoned.year,
    zoned.month - 1,
    zoned.day,
    zoned.hour,
    zoned.minute,
    zoned.second
  );
  const offsetMs = zonedAsUtc - utcGuess;
  const refined = new Date(utcGuess - offsetMs);

  // Second pass handles DST boundaries precisely
  const verify = getZonedParts(refined, timeZone);
  const verifyAsUtc = Date.UTC(
    verify.year,
    verify.month - 1,
    verify.day,
    verify.hour,
    verify.minute,
    verify.second
  );
  const residual = verifyAsUtc - utcGuess;
  return new Date(refined.getTime() - residual);
}

export function getCountdownSnapshot(
  now: Date,
  timeZoneId: string,
  simulateToday = false
): CountdownSnapshot {
  const resolvedTz =
    timeZoneId === 'local'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
      : timeZoneId;

  const zonedNow = getZonedParts(now, resolvedTz);
  const currentYear = zonedNow.year;

  const feb14ThisYear =
    timeZoneId === 'local'
      ? new Date(currentYear, 1, 14, 0, 0, 0)
      : zonedMidnightToUtc(currentYear, 2, 14, resolvedTz);

  const feb15ThisYear =
    timeZoneId === 'local'
      ? new Date(currentYear, 1, 15, 0, 0, 0)
      : zonedMidnightToUtc(currentYear, 2, 15, resolvedTz);

  const actuallyToday = now.getTime() >= feb14ThisYear.getTime() && now.getTime() < feb15ThisYear.getTime();
  const isValentineToday = simulateToday || actuallyToday;

  let targetYear = currentYear;
  let targetDate = feb14ThisYear;

  if (now.getTime() >= feb15ThisYear.getTime()) {
    targetYear = currentYear + 1;
    targetDate =
      timeZoneId === 'local'
        ? new Date(targetYear, 1, 14, 0, 0, 0)
        : zonedMidnightToUtc(targetYear, 2, 14, resolvedTz);
  }

  const prevFeb14 =
    now.getTime() >= feb14ThisYear.getTime()
      ? feb14ThisYear
      : timeZoneId === 'local'
        ? new Date(currentYear - 1, 1, 14, 0, 0, 0)
        : zonedMidnightToUtc(currentYear - 1, 2, 14, resolvedTz);

  const diffMs = isValentineToday ? 0 : Math.max(0, targetDate.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const totalHours = Math.floor(totalSeconds / 3600);
  const totalMinutes = Math.floor(totalSeconds / 60);
  // Average resting heart rate ~72 beats per minute = 1.2 beats per second
  const heartbeatsEstimate = Math.round(totalSeconds * 1.2);

  const cycleTotalMs = Math.max(1, targetDate.getTime() - prevFeb14.getTime());
  const cycleElapsedMs = Math.max(0, Math.min(cycleTotalMs, now.getTime() - prevFeb14.getTime()));
  const yearProgressPercent = isValentineToday
    ? 100
    : Number(((cycleElapsedMs / cycleTotalMs) * 100).toFixed(2));

  const formattedTargetDate = targetDate.toLocaleDateString(undefined, {
    timeZone: timeZoneId === 'local' ? undefined : resolvedTz,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return {
    days,
    hours,
    minutes,
    seconds,
    totalSeconds,
    totalHours,
    totalMinutes,
    heartbeatsEstimate,
    isValentineToday,
    targetYear,
    targetDate,
    formattedTargetDate,
    yearProgressPercent,
  };
}

export function padTwo(n: number): string {
  return String(n).padStart(2, '0');
}
