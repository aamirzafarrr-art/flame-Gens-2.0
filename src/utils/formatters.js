/**
 * Format a numeric amount in Indian Rupees (INR) with en-IN grouping.
 * @param {number} amount
 * @returns {string}
 */
export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

/**
 * Compute remaining countdown parts until the target End Year Sale timestamp.
 * Automatically rolls forward if the target date has passed so the timer stays live.
 * @param {number} targetTimestamp
 * @returns {{ days: string, hours: string, minutes: string, seconds: string }}
 */
export function getCountdownParts(targetTimestamp) {
  const now = Date.now();
  let diff = Math.max(0, targetTimestamp - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= days * 1000 * 60 * 60 * 24;

  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff -= hours * 1000 * 60 * 60;

  const minutes = Math.floor(diff / (1000 * 60));
  diff -= minutes * 1000 * 60;

  const seconds = Math.floor(diff / 1000);

  const pad = (n) => String(n).padStart(2, '0');

  return {
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
  };
}
