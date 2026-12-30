/**
 * Every case study. data/samples.ts decides which page each one lives on.
 *
 * Client projects are real work for real clients. Sample projects use
 * Larkstead Heating & Air, a FICTIONAL company (one carousel uses Ridgeway
 * Plumbing & Heating, also fictional): keep that label, and never present
 * the sample report numbers as results.
 */

import { CF_VIDEOS, GMG_GRAPHICS, GMG_VIDEOS, type ClientVideo } from './client-work'

export type Tool = { name: string; icon?: string }
export type Shot = { src: string; alt: string; caption: string; w: number; h: number }

/** The box an image is shown in: its own shape, so nothing is cut off. */
export const shotAspect = (s: Shot, min = 0.5, max = 4) => `${Math.min(max, Math.max(min, s.w / s.h))}`

export type CaseStudy = {
  slug: string
  /** Filter bucket on the Projects page. */
  cat: 'video' | 'content' | 'planning'
  /** Used as the card kicker. */
  problem: string
  title: string
  outcome: string
  kind: 'client' | 'sample'
  business: string
  industry: string
  tools: Tool[]
  card: { src: string; position?: string }
  hero: Shot
  summary: string
  stats: { value: string; label: string }[]
  fitFor: string[]
  pains: { title: string; text: string }[]
  built: string[]
  steps: { title: string; text: string }[]
  beforeAfter: { before: string; after: string }[]
  /** Optional first group in the gallery, shown before `proof`. */
  photoPosts?: Shot[]
  /** Playable videos (client work). They come first; `heroVideo` replaces the hero image. */
  videos?: ClientVideo[]
  heroVideo?: ClientVideo
  proofTitle?: string
  proof: Shot[]
  testing: { summary: string; fixes: string[] }
  benefits: { title: string; text: string }[]
  human: string
}

const SHEETS: Tool = { name: 'Spreadsheets', icon: '/icons/tools/google-sheets.svg' }
const CLAUDE: Tool = { name: 'Claude', icon: '/icons/ai/claude-color.svg' }
const VO: Tool = { name: 'AI voiceover' }
const META: Tool = { name: 'Facebook & Instagram', icon: '/icons/tools/meta.svg' }

const at = (f: string) => `/images/work/${f}.jpg`
const shot = (f: string, w: number, h: number, alt: string, caption: string): Shot => ({ src: at(f), w, h, alt, caption })

export const caseStudies: CaseStudy[] = [
  {
    slug: 'hvac-content-month',
    cat: 'content',
    problem: 'Plan a full month',
    title: 'One Month of HVAC Content',
    outcome: 'Posts, captions, graphics and a video that answer the questions homeowners ask before they call.',
    kind: 'sample',
    business: 'Larkstead Heating & Air',
    industry: 'Heating and cooling · Broken Arrow, Oklahoma',
    tools: [META, SHEETS, CLAUDE],
    card: { src: at('lark-see-it-first'), position: '50% 0%' },
    hero: shot('lark-see-it-first', 864, 1080, 'Couple in a kitchen looking at a tablet. See it before you pay for it: we photograph, we explain, you decide', 'The promise behind the whole month.'),
    summary:
      'Homeowners often can’t see the problem they are paying to fix. I planned one full month around a simple promise, "See it before you pay for it," from the research to the finished captions and graphics.',
    stats: [
      { value: '30', label: 'Days planned, with a caption for each one' },
      { value: '45', label: 'Finished graphics: 12 photo posts and 33 carousel slides' },
      { value: '5', label: 'Video scripts with shots, spoken lines and on-screen text' },
      { value: '24 s', label: 'Finished video about three signs of AC trouble' },
    ],
    fitFor: ['HVAC and plumbing companies with a small office team', 'Owners who post only when the schedule is quiet', 'Companies that do good work but rarely show it'],
    pains: [
      { title: 'Good work nobody sees', text: 'The crew finishes the job and drives away. The page still shows a post from last season.' },
      { title: 'Everyone sounds the same', text: 'Two of the three local home pages I read already promised clear options or transparent pricing. Saying it again would not stand out.' },
      { title: 'Homeowners are wary', text: 'They can’t judge a repair they can’t see, so they worry about paying for something they don’t need.' },
      { title: 'Busy and slow seasons', text: 'Phones ring all day in a heat wave. Spring is the better time to fill the calendar.' },
    ],
    built: [
      'Audience research that put homeowners aged about 35 to 64 first',
      'A review of three local HVAC company home pages',
      'Six content pillars and a 30-day calendar',
      '30 captions and five video scripts',
      '12 photo posts with real people, no cartoons',
      'Five carousels with 33 slides, including one for a plumbing company',
      'One finished video made from photos, so nobody had to be filmed',
      'The promise: we photograph it, we explain it, you decide',
    ],
    steps: [
      { title: 'Research', text: 'Find out what homeowners worry about before they call a contractor.' },
      { title: 'Plan', text: 'Match topics to the season, the services and open appointments.' },
      { title: 'Create', text: 'Write the captions, scripts and graphics.' },
      { title: 'Approve', text: 'A licensed technician would check every technical statement before scheduling.' },
    ],
    beforeAfter: [
      { before: 'Posting when the schedule is quiet', after: 'A calendar for the whole month' },
      { before: '"Honest and reliable service"', after: 'A photo of the part before any repair is agreed' },
      { before: '"Call now!" in every post', after: 'Useful answers, with offers at the right time' },
      { before: 'Technical terms', after: 'Plain words a homeowner can repeat to their family' },
    ],
    photoPosts: [
      shot('lark-your-ac-is-talking', 864, 1080, 'Family on a sofa looking uncomfortable. Your AC talks before it quits, with three warning signs', 'Three warning signs, in plain words.'),
      shot('lark-see-it-first', 864, 1080, 'Couple in a kitchen looking at a tablet. See it before you pay for it, in three steps', 'The company’s promise in three steps.'),
      shot('lark-four-questions', 864, 1080, 'Homeowner talking with a contractor. Hiring an HVAC company? Ask all four of these', 'Four questions to save before hiring anyone.'),
      shot('lark-check-the-filter', 864, 1080, 'Woman writing on a notepad beside a monthly air filter checklist', 'A monthly habit, shown as a checklist.'),
      shot('lark-spring-ac-check', 864, 1080, 'Technician with a flashlight checking an outdoor AC unit, with six items a spring check should cover', 'What a spring check should cover.'),
      shot('lark-know-whos-coming', 864, 1080, 'Smiling technician greeting a customer. Know who’s at the door: name, photo and arrival window', 'A trust post for people who worry about strangers at home.'),
      shot('lark-spring-check-offer', 864, 1080, 'Family on a sofa above a coupon for a spring AC check. The price is a blank space', 'An offer with space for the real price and terms.'),
      shot('lark-skip-the-rush', 864, 1080, 'Couple in front of their garage. Book April. Skip the June line', 'A reason to book before summer.'),
      shot('lark-heat-at-7', 864, 1080, 'Technician at a thermostat. Heat at 7:00 a.m., cool at 3:00 p.m.', 'A local post about April weather in Oklahoma.'),
      shot('lark-three-fans', 864, 1080, 'Woman sitting between three fans. Three fans is not a cooling plan', 'A light post with a useful reminder.'),
      shot('lark-cooling-heating-air', 864, 1080, 'Three services with photos: cooling, heating and indoor air', 'All three services in one look.'),
      shot('lark-customer-review-template', 864, 1080, 'Handshake photo behind a review card with blank spaces for an approved customer review', 'A template. It stays blank until a real customer agrees.'),
    ],
    proofTitle: 'Carousels',
    proof: [
      shot('lark-carousel-1', 2096, 640, 'First four slides of a carousel: Five signs your AC needs a pro', '"Five signs your AC needs a pro." Slides 1 to 4 of 7.'),
      shot('lark-carousel-2', 2096, 640, 'First four slides of a carousel: You service the mower. What about the AC?', '"You service the mower. What about the AC?" Slides 1 to 4 of 6.'),
      shot('lark-carousel-3', 2096, 640, 'First four slides of a carousel: Before you shake hands on a new AC', '"Before you shake hands on a new AC." Slides 1 to 4 of 7.'),
      shot('lark-carousel-5', 2096, 640, 'First four slides of a carousel: A tech is coming. Do these four things', '"A tech is coming. Do these four things." Slides 1 to 4 of 6.'),
      shot('lark-carousel-4', 2096, 640, 'First four slides of a plumbing carousel: Five plumbing problems that won’t fix themselves', 'A plumbing sample for Ridgeway Plumbing & Heating, also fictional. Slides 1 to 4 of 7.'),
    ],
    testing: {
      summary: 'The main technical facts came from named sources, such as ENERGY STAR and the EPA. Every graphic was checked for size, spelling and readable text. A licensed technician would still need to approve the content before real use.',
      fixes: [
        'Every graphic has space for the license number, because Oklahoma requires it in advertising',
        'Prices and dates stay blank until the company confirms them',
        'No review was invented. The review graphic is a template',
        'Photos are free-license stock and say so on the graphic. A real company would use its own jobs, with permission',
        'Competitors’ social posts, ads and Google reviews were not reviewed',
      ],
    },
    benefits: [
      { title: 'A month ready to review', text: 'You see every topic, caption and graphic before anything is scheduled.' },
      { title: 'Proof of your work', text: 'Job photos show homeowners what you do, not only what you claim.' },
      { title: 'Timed to the season', text: 'Offers go out when you have open appointments.' },
      { title: 'Less work for your team', text: 'Your part is to share facts, take a few job photos and approve.' },
    ],
    human: 'Your licensed technician approves technical statements. Your office confirms prices, dates and open appointments.',
  },
  {
    slug: 'reply-and-approval-guide',
    cat: 'planning',
    problem: 'Answer homeowners faster',
    title: 'Reply Guide & Approval Workflow',
    outcome: 'Ready replies, clear approvals and a plan for safety calls and complaints.',
    kind: 'sample',
    business: 'Larkstead Heating & Air',
    industry: 'Heating and cooling · Broken Arrow, Oklahoma',
    tools: [SHEETS, META, CLAUDE],
    card: { src: at('lark-replies'), position: '0% 0%' },
    hero: shot('lark-replies', 1600, 1019, 'Table of homeowner messages and the reply for each one', 'Four common messages and what to do with each one.'),
    summary:
      'A homeowner with no cooling may message three companies and book the first one that answers. I wrote a handbook that tells the team who replies, what to say and what to do when a message is about safety.',
    stats: [
      { value: '7', label: 'Reply situations covered' },
      { value: '3', label: 'Escalation levels, from routine to critical' },
      { value: '7', label: 'Steps from topic to report' },
      { value: '60 min', label: 'Reply goal during business hours' },
    ],
    fitFor: ['Companies where several people answer messages', 'Owners who approve posts between jobs', 'Teams that take emergency calls'],
    pains: [
      { title: 'Slow replies', text: 'A message sits unread while the office is on the phone.' },
      { title: 'Diagnosis by comment', text: 'People ask what is wrong with their AC and expect an answer online.' },
      { title: 'Safety messages', text: 'A gas smell or an alarm needs a different answer from a price question.' },
      { title: 'Unclear approval', text: 'Nobody is sure who said yes to the price in the post.' },
    ],
    built: [
      'A table of who writes, approves and publishes',
      'A monthly timeline with approval deadlines',
      'Replies for bookings, prices, complaints, reviews and safety',
      'A three-photo habit for technicians',
      'A plan for hot weeks when calls suddenly rise',
      'A tracker to keep the work in one place',
    ],
    steps: [
      { title: 'Draft', text: 'I send the full post with its caption, graphic and sources.' },
      { title: 'Review', text: 'The right person checks it: a technician for facts, the office for prices.' },
      { title: 'Approve', text: 'Approval is written, with a name and a date.' },
      { title: 'Publish and check', text: 'The post is scheduled in the company’s time zone, then checked once it is live.' },
    ],
    beforeAfter: [
      { before: '"It’s probably your compressor"', after: '"Several things can cause that, so we’d want to see it"' },
      { before: 'Silence counts as yes', after: 'Nothing is posted without a clear yes' },
      { before: 'A gas smell answered like a booking', after: 'Leave the home first, then call 911 or the gas utility' },
      { before: 'One shared password', after: 'Each person gets only the access they need' },
    ],
    proof: [
      shot('lark-plan', 1600, 1019, 'Table of six content pillars and how many April posts each one has', 'Six pillars, each with a clear job.'),
      shot('lark-report-2', 1200, 1553, 'Sample report page showing slow weekend replies as the main problem, invented data', 'The sample report tracks reply times. Sample data.'),
    ],
    testing: {
      summary: 'I wrote the replies around situations a home service office is likely to meet. The owner, a licensed technician and an adviser would need to review the guide before real use.',
      fixes: [
        'Safety messages get their own reply and a phone call to the service manager',
        'Changing a price or a technical statement means getting approval again',
        'Post times are set in Central Time, because I work from the Philippines',
        'Addresses and payment details stay out of public comments',
      ],
    },
    benefits: [
      { title: 'Faster first replies', text: 'The team has the words ready before the message arrives.' },
      { title: 'Clear approvals', text: 'You can see who approved each post and when.' },
      { title: 'A calm response', text: 'Everyone knows the first step when something goes wrong.' },
      { title: 'Easy to hand over', text: 'A new office team member can follow the same guide.' },
    ],
    human: 'Diagnosis, safety decisions, quotes and complaints stay with the company’s own team.',
  },
  {
    slug: 'monthly-report',
    cat: 'planning',
    problem: 'See what is working',
    title: 'Monthly Social Media Report',
    outcome: 'A three-page report that starts with the point and ends with a plan for next month.',
    kind: 'sample',
    business: 'Larkstead Heating & Air',
    industry: 'Heating and cooling · Broken Arrow, Oklahoma',
    tools: [SHEETS, CLAUDE],
    card: { src: at('lark-report-2'), position: '0% 0%' },
    hero: shot('lark-report-1', 1200, 1553, 'First page of a sample social media report, marked as sample data', 'Page 1. Every number is invented.'),
    summary:
      'Many reports list likes and leave the owner to work out what they mean. I designed one that follows inquiries through to booked visits, shows a missed goal openly and ends with a plan. All of its numbers are invented.',
    stats: [
      { value: '3', label: 'Pages, short enough to read between jobs' },
      { value: '1', label: 'Main message at the top' },
      { value: '4', label: 'Actions for the next month, each with an owner' },
      { value: '0', label: 'Promises that posts caused sales' },
    ],
    fitFor: ['Owners who want the short version', 'Companies that ask callers how they heard about them', 'Teams deciding what to post next'],
    pains: [
      { title: 'Too many numbers', text: 'Likes and views fill the page, but the point is missing.' },
      { title: 'No link to the schedule', text: 'The report never says whether anyone asked for a visit.' },
      { title: 'Hidden problems', text: 'Missed goals are left out or explained away.' },
      { title: 'No next step', text: 'The report ends and nothing changes.' },
    ],
    built: [
      'A two-sentence summary at the top',
      'A table from inquiry to qualified lead to booked visit',
      'The month’s strongest posts and what they may tell us',
      'A plan for next month with an owner for each action',
      'A spreadsheet template for real monthly numbers',
    ],
    steps: [
      { title: 'Collect', text: 'Record the same measures on the same dates each month.' },
      { title: 'Compare', text: 'Use rates, so a large post and a small post can be compared fairly.' },
      { title: 'Explain', text: 'Separate what happened from what may have caused it.' },
      { title: 'Decide', text: 'Agree on what to repeat, change or stop.' },
    ],
    beforeAfter: [
      { before: 'A page of screenshots', after: 'One clear message, then the proof' },
      { before: '"This post brought in jobs"', after: '"Eight visits were booked. One month can’t prove why"' },
      { before: 'Missed goals left out', after: 'Slow weekend replies shown, with a fix' },
    ],
    proof: [
      shot('lark-report-2', 1200, 1553, 'Report page on what performed well and what needs improvement, invented data', 'Page 2 shows what worked and what didn’t. Sample data.'),
      shot('lark-report-3', 1200, 1553, 'Report page with four actions for May, invented data', 'Page 3 sets the plan for next month. Sample data.'),
    ],
    testing: {
      summary: 'The numbers were invented to show how I report. They are not results from a real company.',
      fixes: [
        'Marked every page as sample data',
        'Explained what counts as a qualified inquiry',
        'Added a section on what the report can’t prove',
        'Avoided claiming that posts caused more jobs',
      ],
    },
    benefits: [
      { title: 'Quick to read', text: 'The main point is in the first two sentences.' },
      { title: 'Honest', text: 'You see what missed the goal as well as what worked.' },
      { title: 'Useful', text: 'Each report ends with actions, not just numbers.' },
      { title: 'Easy to repeat', text: 'The same template works every month.' },
    ],
    human: 'Your office confirms the booked visits. You decide what to do next.',
  },
  {
    slug: 'clear-financials-videos',
    cat: 'video',
    problem: 'Teach with short videos',
    title: 'Clear Financials Videos',
    outcome: '19 short videos that explain bookkeeping in plain English.',
    kind: 'client',
    business: 'Clear Financials Bookkeeping',
    industry: 'Bookkeeping · Small business owners',
    tools: [CLAUDE, VO],
    card: { src: at('cf-receipts'), position: '50% 58%' },
    hero: shot('cf-board', 1580, 720, 'Four frames from Clear Financials videos', 'Frames from "Keep Your Receipts" and "Cash Flow vs Profit."'),
    summary:
      'Clear Financials wanted to teach small business owners, not sell to them. I made short vertical videos that each take one money question and answer it with simple pictures and everyday examples.',
    stats: [
      { value: '19', label: 'Videos completed' },
      { value: '9:16', label: 'Vertical format for Reels and Stories' },
      { value: '34 s', label: 'Length of "Keep Your Receipts"' },
      { value: '1', label: 'Main idea in every video' },
    ],
    fitFor: ['Companies with services people find confusing', 'Owners who do not want to appear on camera', 'Companies that want to teach first'],
    pains: [
      { title: 'A dry topic', text: 'Most people scroll past a post about bookkeeping.' },
      { title: 'Confusing words', text: 'Terms like cash flow and profit sound alike to a busy owner.' },
      { title: 'No one on camera', text: 'The videos had to work without filming a person.' },
      { title: 'No hard selling', text: 'The brand wanted to help first.' },
    ],
    built: [
      'Scripts that answer one question at a time',
      'Storyboards to review before production',
      'Motion graphics in the brand’s colors',
      'Voiceover, music and highlighted key words',
      'Topics such as receipts, budgets, cash flow, mileage and taxes',
    ],
    steps: [
      { title: 'Choose one question', text: 'Start with something a business owner would really ask.' },
      { title: 'Write the script', text: 'Short sentences, everyday examples and no jargon.' },
      { title: 'Storyboard', text: 'Plan each scene and change it before the final video.' },
      { title: 'Produce', text: 'Add motion, voice and music, then check it on a phone-sized screen.' },
    ],
    beforeAfter: [
      { before: 'A long explanation', after: 'One idea in a short video' },
      { before: 'Accounting terms', after: 'A coffee shop, a receipt and a bank balance' },
      { before: '"Contact us today"', after: 'A tip worth saving' },
    ],
    videos: CF_VIDEOS,
    heroVideo: CF_VIDEOS[0],
    proof: [],
    testing: {
      summary: 'Each video went through a storyboard and a final check for timing, sound, spelling and readable text. The people, businesses and amounts shown in the videos are examples.',
      fixes: [
        'Slowed the transitions so viewers have time to read',
        'Used highlighted key words instead of full subtitles, as the client’s style asked',
        'Kept text inside the safe area so app buttons do not cover it',
        'Made with AI assistance, including the voiceovers',
      ],
    },
    benefits: [
      { title: 'Easy to understand', text: 'One question, one answer, one next step.' },
      { title: 'No filming needed', text: 'Motion graphics work when nobody wants to be on camera.' },
      { title: 'A familiar look', text: 'The same colors and logo in every video.' },
      { title: 'Helpful first', text: 'People learn something even if they never buy.' },
    ],
    human: 'The business checks the facts and decides what gets posted.',
  },
  {
    slug: 'gmg-videos',
    cat: 'video',
    problem: 'Fill a content calendar',
    title: 'Global Marketing Group',
    outcome: '11 videos and 18 graphics for business owners.',
    kind: 'client',
    business: 'Global Marketing Group',
    industry: 'Marketing and business support',
    tools: [CLAUDE, VO],
    card: { src: at('gmg-poll'), position: '50% 0%' },
    hero: shot('gmg-poll', 1280, 720, 'Poll video asking What’s your biggest challenge right now?', 'A Saturday poll made to get people talking in the comments.'),
    summary:
      'Global Marketing Group needed videos and graphics for its content calendar. I turned planned topics into clear, branded posts, including a comment poll, website tips, a year-end checklist and holiday graphics.',
    stats: [
      { value: '11', label: 'Videos completed' },
      { value: '18', label: 'Graphics completed' },
      { value: '4', label: 'Steps in the year-end checklist' },
      { value: '16:9', label: 'Video format for all 11 videos' },
    ],
    fitFor: ['Companies with a content calendar but no time to produce it', 'Companies that want more comments, not only views', 'Teams that need one style across many topics'],
    pains: [
      { title: 'Ideas without content', text: 'Topics sat in a calendar, waiting to become finished posts.' },
      { title: 'Posts that end the conversation', text: 'An announcement gives people nothing to answer.' },
      { title: 'Many services', text: 'Each topic needed its own simple message.' },
      { title: 'A strong brand style', text: 'Fonts, colors and logo had to match every time.' },
    ],
    built: [
      'A three-answer poll that is easy to reply to with one letter',
      'A four-step checklist for closing the year',
      'Website tips shown on real-looking screens',
      'Seasonal posts planned around the calendar',
      'Scripts, storyboards, voiceover and music',
      '18 graphics for daily, holiday and New Year posts',
    ],
    steps: [
      { title: 'Read the calendar', text: 'Find the one message behind each planned post.' },
      { title: 'Storyboard', text: 'Show the client each scene before production.' },
      { title: 'Revise', text: 'Improve the layout, wording and pace from feedback.' },
      { title: 'Finish', text: 'Add voice, music and brand details, then check the final file.' },
    ],
    beforeAfter: [
      { before: 'A row in a spreadsheet', after: 'A finished video' },
      { before: '"Here is our service"', after: '"Which one sounds like you?"' },
      { before: 'A crowded closing screen', after: 'Three aligned answers and one clear request' },
    ],
    videos: GMG_VIDEOS,
    heroVideo: GMG_VIDEOS[0],
    proofTitle: 'Graphics',
    proof: GMG_GRAPHICS,
    testing: {
      summary: 'Storyboards were reviewed first, and the final files were checked for sound, spelling and layout. The names, votes, comments and numbers shown are examples.',
      fixes: [
        'Rebuilt a closing screen that looked unorganized',
        'Removed background shapes that looked generic',
        'Ended with useful tips instead of a sales pitch',
        'Made with AI assistance, including the images and voiceovers',
      ],
    },
    benefits: [
      { title: 'A calendar that gets done', text: 'Planned topics become finished content.' },
      { title: 'Easy to answer', text: 'Simple questions make it easier for people to comment.' },
      { title: 'On brand', text: 'Your fonts, colors and logo stay consistent.' },
      { title: 'Feedback before the final', text: 'You see the storyboard first.' },
    ],
    human: 'The client approves the message and decides when to post.',
  },
]

export const findCaseStudy = (slug: string | undefined) => caseStudies.find((c) => c.slug === slug)
