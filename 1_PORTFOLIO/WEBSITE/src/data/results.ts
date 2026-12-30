/**
 * Completed work for /results, the Home card and the phone Home.
 * These are counts of finished work, not performance. Do not add views,
 * followers or sales unless there is a verified source for them.
 */
export type Result = { value: string; label: string; detail: string; slug: string; project: string }

export const HEADLINE_RESULTS: Result[] = [
  { value: '70', label: 'Home service posts planned', detail: '30 for heating and air, 20 for plumbing and 20 for a new cleaning company, with a caption for each one.', slug: 'hvac-content-month', project: 'Larkstead Heating & Air' },
  { value: '117', label: 'Home service graphics designed', detail: '36 photo posts and 81 carousel slides, all made with real photos.', slug: 'plumbing-content-month', project: 'Tannerbrook Plumbing' },
  { value: '10', label: 'Reply situations in one guide', detail: 'Bookings, prices, damage, private details, safety and more.', slug: 'opening-week-plan', project: 'Opening Week Plan' },
  { value: '30', label: 'Client videos completed', detail: '19 for Clear Financials Bookkeeping and 11 for Global Marketing Group.', slug: 'clear-financials-videos', project: 'Clear Financials' },
]

export const PROJECT_RESULTS: { slug: string; project: string; kind: 'client' | 'sample'; results: { value: string; label: string }[] }[] = [
  { slug: 'hvac-content-month', project: 'Larkstead Heating & Air', kind: 'sample', results: [
    { value: '30', label: 'Days of posts for Facebook, Instagram and LinkedIn' },
    { value: '45', label: 'Finished graphics' },
    { value: '3', label: 'More pieces: a reply guide, a report and a video' },
  ] },
  { slug: 'plumbing-content-month', project: 'Tannerbrook Plumbing', kind: 'sample', results: [
    { value: '20', label: 'Posts for Instagram and YouTube' },
    { value: '36', label: 'Finished graphics' },
    { value: '3', label: 'More pieces: a freeze guide, a report and a video' },
  ] },
  { slug: 'cleaning-company-launch', project: 'Dovemere Home Cleaning', kind: 'sample', results: [
    { value: '20', label: 'Launch posts for Facebook and TikTok' },
    { value: '36', label: 'Finished graphics' },
    { value: '3', label: 'More pieces: an opening week plan, a report and a video' },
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
