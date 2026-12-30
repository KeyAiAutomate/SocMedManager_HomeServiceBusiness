import type { Shot } from './case-studies'

/** Real client work: every finished video, and the GMG graphics. */
export type ClientVideo = { id: string; title: string; length: string; w: number; h: number }

export const clientVideoSrc = (v: ClientVideo) => `/video/clients/${v.id}.mp4`
export const clientPoster = (v: ClientVideo) => `/images/clients/${v.id}.jpg`

export const CF_VIDEOS: ClientVideo[] = [
  { id: 'cf-keep-your-receipts', title: 'Keep Your Receipts', length: '34 s', w: 540, h: 960 },
  { id: 'cf-cash-flow-vs-profit', title: 'Cash Flow vs Profit', length: '1:11', w: 540, h: 960 },
  { id: 'cf-3-signs-your-books', title: '3 Signs About Your Books', length: '59 s', w: 540, h: 960 },
  { id: 'cf-tax-season-reel', title: 'Tax Season Checklist', length: '54 s', w: 540, h: 960 },
  { id: 'cf-every-number-tells-a-story', title: 'Every Number Tells a Story', length: '58 s', w: 540, h: 960 },
  { id: 'cf-mileage-tracking', title: 'Mileage Tracking', length: '41 s', w: 540, h: 960 },
  { id: 'cf-you-run-the-business', title: 'You Run the Business', length: '44 s', w: 540, h: 960 },
  { id: 'cf-separate-bank-account', title: 'Separate Bank Account', length: '59 s', w: 540, h: 960 },
  { id: 'cf-budget-tip', title: 'Budget Tip', length: '1:20', w: 540, h: 960 },
  { id: 'cf-expense-approvals', title: 'Expense Approvals', length: '1:00', w: 540, h: 960 },
  { id: 'cf-record-keeping', title: 'Record Keeping', length: '1:43', w: 540, h: 960 },
  { id: 'cf-bill-reminders', title: 'Bill Reminders', length: '1:04', w: 540, h: 960 },
  { id: 'cf-payroll-frequency', title: 'Payroll Frequency', length: '40 s', w: 540, h: 960 },
  { id: 'cf-chart-of-accounts', title: 'Chart of Accounts', length: '1:20', w: 540, h: 960 },
  { id: 'cf-your-success-our-priority', title: 'Your Success, Our Priority', length: '1:31', w: 540, h: 960 },
  { id: 'cf-spreadsheet-evenings', title: 'Spreadsheet Evenings', length: '1:20', w: 540, h: 960 },
  { id: 'cf-effective-bookkeeping', title: 'Effective Bookkeeping', length: '1:10', w: 540, h: 960 },
  { id: 'cf-qbo-setup', title: 'QuickBooks Online Setup', length: '1:20', w: 540, h: 960 },
  { id: 'cf-unique-bookkeeping', title: 'Bookkeeping Is Not One Size Fits All', length: '54 s', w: 540, h: 960 },
]

export const GMG_VIDEOS: ClientVideo[] = [
  { id: 'gmg-biggest-challenge-poll', title: 'What’s Your Biggest Challenge?', length: '1:04', w: 960, h: 540 },
  { id: 'gmg-close-the-books-2026', title: 'Ready to Close the Books on 2026?', length: '50 s', w: 960, h: 540 },
  { id: 'gmg-3-website-fixes', title: '3 Website Fixes', length: '44 s', w: 960, h: 540 },
  { id: 'gmg-business-owner-moments', title: 'Business Owner Moments', length: '54 s', w: 960, h: 540 },
  { id: 'gmg-last-minute-holiday-searches', title: 'Last-Minute Holiday Searches', length: '1:04', w: 960, h: 540 },
  { id: 'gmg-inquiry-to-booked-call', title: 'From Inquiry to Booked Call', length: '1:06', w: 960, h: 540 },
  { id: 'gmg-reply-before-your-competitor', title: 'Reply Before Your Competitor', length: '53 s', w: 960, h: 540 },
  { id: 'gmg-scattered-leads-one-system', title: 'Scattered Leads, One System', length: '56 s', w: 960, h: 540 },
  { id: 'gmg-event-sign-ups-to-clients', title: 'From Event Sign-Ups to Clients', length: '55 s', w: 960, h: 540 },
  { id: 'gmg-follow-up-schedule', title: 'The Follow-Up Schedule', length: '1:30', w: 960, h: 540 },
  { id: 'gmg-smart-calendar-systems', title: 'Smart Calendar Systems', length: '1:03', w: 960, h: 540 },
]

const g = (name: string, alt: string, caption: string): Shot => ({ src: `/images/clients/gmg-g-${name}.jpg`, alt, caption, w: 1200, h: 800 })

export const GMG_GRAPHICS: Shot[] = [
  g('invoices', 'Is every invoice for 2026 out the door?', 'A year-end reminder about sending invoices.'),
  g('missed-calls', 'Your phone will still ring even while you are closed', 'A holiday post about missed calls.'),
  g('christmas-eve-faq', 'Christmas Eve FAQ: Can someone cover my business so I can take time off?', 'One question owners ask, answered on Christmas Eve.'),
  g('quiet-week', 'The quiet week after Christmas', 'A calm post for a quiet week.'),
  g('year-end-review', 'Year-end review and 2027 planning', 'A planning post with a simple checklist.'),
  g('marketing-goals', 'Setting 2027 marketing goals without last year’s numbers?', 'A question that leads to one clear idea.'),
  g('connect-tools', 'Still copying data between apps by hand?', 'A simple picture of connected tools.'),
  g('website-refresh', 'Does my website need a refresh before 2027?', 'A website question for New Year’s Eve.'),
  g('new-year', 'Happy New Year greeting for 2027', 'A New Year greeting in the brand’s colors.'),
  g('resolution', 'Is your 2027 resolution to stop doing everything yourself?', 'A before-and-after idea in one picture.'),
  g('follow-up', 'Back to work tomorrow. Is your follow-up system ready?', 'A Sunday reminder before the first work week.'),
  g('growth-systems', 'Growth without systems fails all at once', 'Monday: growth and systems.'),
  g('late-payment', 'One late payment can create a ripple effect', 'Tuesday: cash flow.'),
  g('slow-website', 'A slow website costs you money', 'Wednesday: a slow site beside a fast one.'),
  g('bad-review', 'One unanswered bad review can hurt your reputation', 'Thursday: replying to reviews.'),
  g('wrong-va', 'The wrong VA can create more work', 'Friday: right fit and wrong fit, side by side.'),
  g('crm-data', 'Bad CRM data breaks everything downstream', 'Saturday: clean customer records.'),
  g('burnout', 'Burnout is a business risk', 'Sunday: sharing the work.'),
]
