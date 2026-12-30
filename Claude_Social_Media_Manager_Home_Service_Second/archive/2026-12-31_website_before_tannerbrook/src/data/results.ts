/**
 * Completed work for /results, the Home card and the phone Home.
 * These are counts of finished work, not performance. Do not add views,
 * followers or sales unless there is a verified source for them.
 */
export type Result = { value: string; label: string; detail: string; slug: string; project: string }

export const HEADLINE_RESULTS: Result[] = [
  { value: '30', label: 'HVAC posts planned', detail: 'One for every day of the month, each with a caption.', slug: 'hvac-content-month', project: 'Larkstead Heating & Air' },
  { value: '45', label: 'Home service graphics designed', detail: '12 photo posts and 33 carousel slides. Seven slides are for a plumbing company.', slug: 'hvac-content-month', project: 'Larkstead Heating & Air' },
  { value: '7', label: 'Reply situations covered', detail: 'Bookings, prices, complaints, reviews, safety messages and more.', slug: 'reply-and-approval-guide', project: 'Reply Guide' },
  { value: '30', label: 'Client videos completed', detail: '19 for Clear Financials Bookkeeping and 11 for Global Marketing Group.', slug: 'clear-financials-videos', project: 'Clear Financials' },
]

export const PROJECT_RESULTS: { slug: string; project: string; kind: 'client' | 'sample'; results: { value: string; label: string }[] }[] = [
  { slug: 'hvac-content-month', project: 'Larkstead Heating & Air', kind: 'sample', results: [
    { value: '30', label: 'Days of posts for Facebook, Instagram and LinkedIn' },
    { value: '45', label: 'Finished graphics' },
    { value: '3', label: 'More pieces: a reply guide, a report and a video' },
  ] },
  { slug: 'clear-financials-videos', project: 'Clear Financials Bookkeeping', kind: 'client', results: [
    { value: '19', label: 'Short educational videos' },
    { value: '9:16', label: 'Vertical format for phones' },
    { value: '1', label: 'Main idea in every video' },
  ] },
  { slug: 'gmg-videos', project: 'Global Marketing Group', kind: 'client', results: [
    { value: '11', label: 'Tips, polls and service videos' },
    { value: '18', label: 'Graphics for daily and holiday posts' },
    { value: '4', label: 'Steps in the year-end checklist' },
  ] },
]

export const METHOD = [
  { title: 'Finished work only', body: 'I counted final videos, posts and graphics, not drafts or ideas.' },
  { title: 'Client or sample', body: 'Every project says whether it was for a client or a fictional business.' },
  { title: 'Checked before delivery', body: 'Videos and graphics were checked for spelling, layout and readable text.' },
  { title: 'Open about AI', body: 'I use AI to help with research, writing, design and voiceovers, and I review the work.' },
]
