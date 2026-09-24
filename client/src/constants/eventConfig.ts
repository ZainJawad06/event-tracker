export const EVENT_CONFIG = {
  title: 'RACEx360 2026',
  fullTitle: 'RACEx360 Emerging Technology Conference 2026',
  tagline: 'GENAI · CLOUD · CYBERSECURITY · DEEPTECH',
  date: '25 SEPTEMBER 2026',
  location: 'TAJ WEST END, BENGALURU',
  halls: ['Hall A', 'Hall B', 'Hall C'] as const,
  organizer: 'REVA University',
};

export type HallType = (typeof EVENT_CONFIG.halls)[number];
