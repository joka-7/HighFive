const DATE_KEY = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Whole calendar days from `now`'s local day to `examDate` (YYYY-MM-DD):
 * 0 on the day itself, negative once it has passed. Throws on a malformed or
 * impossible date so a bad stored value surfaces instead of showing "NaN days".
 */
export function daysUntilExam(examDate: string, now: number): number {
  const match = DATE_KEY.exec(examDate);
  if (!match) throw new Error(`Invalid exam date: ${examDate}`);
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const exam = new Date(year, month - 1, day);
  if (exam.getFullYear() !== year || exam.getMonth() !== month - 1 || exam.getDate() !== day) {
    throw new Error(`Invalid exam date: ${examDate}`);
  }
  const today = new Date(now);
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  // Math.round absorbs the 23/25-hour days around DST changes.
  return Math.round((exam.getTime() - todayStart.getTime()) / 86_400_000);
}
