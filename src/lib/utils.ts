/**
 * Calculate working days between two dates, respecting the company work week mask.
 * @param startDate - Start date string (YYYY-MM-DD)
 * @param endDate - End date string (YYYY-MM-DD)
 * @param workWeekMask - 7-char binary string, Mon=0, Sun=6. "1111100" = Mon-Fri
 * @param halfDayStart - If true, start date counts as 0.5
 * @param halfDayEnd - If true, end date counts as 0.5
 */
export function calculateWorkingDays(
  startDate: string,
  endDate: string,
  workWeekMask: string = '1111100',
  halfDayStart: boolean = false,
  halfDayEnd: boolean = false
): number {
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0;
  if (end < start) return 0;

  let count = 0;
  const current = new Date(start);

  while (current <= end) {
    // getDay(): 0=Sun, 1=Mon, ..., 6=Sat
    // mask index: 0=Mon, 1=Tue, ..., 6=Sun
    const jsDay = current.getDay();
    const maskIndex = jsDay === 0 ? 6 : jsDay - 1;

    if (workWeekMask[maskIndex] === '1') {
      const isStart = current.getTime() === start.getTime();
      const isEnd = current.getTime() === end.getTime();

      if (isStart && isEnd && halfDayStart) {
        count += 0.5;
      } else if (isStart && halfDayStart) {
        count += 0.5;
      } else if (isEnd && halfDayEnd) {
        count += 0.5;
      } else {
        count += 1;
      }
    }

    current.setDate(current.getDate() + 1);
  }

  return count;
}

/**
 * Format a date string to human-readable format
 */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Format a date range for display
 */
export function formatDateRange(start: string, end: string): string {
  if (start === end) return formatDate(start);
  return `${formatDate(start)} — ${formatDate(end)}`;
}

/**
 * Get relative time string
 */
export function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateStr);
}

/**
 * Generate initials from a full name
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Get status badge class
 */
export function getStatusClass(status: string): string {
  const map: Record<string, string> = {
    pending: 'badge-pending',
    approved: 'badge-approved',
    rejected: 'badge-rejected',
    cancelled: 'badge-cancelled',
  };
  return map[status] || 'badge-pending';
}

/**
 * Format number with commas
 */
export function formatNumber(n: number): string {
  return n.toLocaleString();
}
