/**
 * Rank Large — Site & Booking Configuration
 *
 * Replace `calLink` with your verified Cal.com event path
 * (for example: "rank-large/intro-call" — no leading slash or full URL).
 * Leave empty ("") to display the honest setup-pending fallback.
 *
 * Nothing is booked, sent, or connected until you supply a verified link
 * and authorize publishing this site.
 */
window.RANK_LARGE_CONFIG = {
  // Verified Cal.com booking path, e.g. "your-handle/30min"
  calLink: "",

  // Optional label displayed beneath the embedded scheduler fallback link
  calBaseUrl: "https://cal.com",

  // Optional owner-verified contact email (leave empty if not configured)
  contactEmail: "",

  // Optional production origin used only for documentation/sharing setup
  siteUrl: "",
};
