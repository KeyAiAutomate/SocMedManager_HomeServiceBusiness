/**
 * Every case study. data/samples.ts decides which page each one lives on.
 *
 * Client projects are real work for real clients. Sample projects use
 * Larkstead Heating & Air, a FICTIONAL company (one carousel uses Ridgeway
 * Plumbing & Heating, also fictional), Tannerbrook Plumbing and Dovemere Home
 * Cleaning, both FICTIONAL too: keep that label, and never present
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
const IGYT: Tool = { name: 'Instagram & YouTube' }
const FBTT: Tool = { name: 'Facebook & TikTok' }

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
    slug: 'plumbing-content-month',
    cat: 'content',
    problem: 'Reach new homeowners',
    title: 'One Month of Plumbing Content',
    outcome: 'Posts and short videos that show new homeowners what to do before a pipe leaks or freezes.',
    kind: 'sample',
    business: 'Tannerbrook Plumbing',
    industry: 'Plumbing · Rockford, Illinois',
    tools: [IGYT, SHEETS, CLAUDE],
    card: { src: at('tann-find-the-shutoff'), position: '50% 0%' },
    hero: shot('tann-find-the-shutoff', 864, 1080, 'Smiling couple in a new home. You found the house, now find the shutoff. A red tag reads: Main water shutoff', 'The first post of the month, with the red tag.'),
    summary:
      'New homeowners often learn about their plumbing during an emergency. I planned a month around one promise, "Find it before you need it." At every visit, the plumber finds the main water shutoff, tests it and hangs a red tag on it.',
    stats: [
      { value: '20', label: 'Posts planned: 12 for Instagram and 8 YouTube Shorts' },
      { value: '36', label: 'Finished graphics: 12 photo posts and 24 carousel slides' },
      { value: '8', label: 'Video scripts with shots, spoken lines and on-screen text' },
      { value: '24 s', label: 'Finished video about the main water shutoff' },
    ],
    fitFor: ['Plumbing companies in areas with cold winters', 'Companies that want to meet homeowners before an emergency', 'Small teams that can approve a few posts a week'],
    pains: [
      { title: 'Called only in a panic', text: 'Many people look for a plumber when water is already on the floor.' },
      { title: 'New owners don’t know the house', text: 'They may not know where the shutoff is, or whether it still turns.' },
      { title: 'The same promises everywhere', text: 'The local companies I looked at led with emergency service, years in business and upfront pricing.' },
      { title: 'Advice that can go wrong', text: 'An old valve can break if someone forces it, so every tip needs a clear place to stop.' },
    ],
    built: [
      'Audience research for first-time owners of older homes',
      'Five content pillars and a 20-post calendar',
      '20 captions and eight video scripts',
      '12 photo posts with real people. Four are ready backups',
      'Four carousels with 24 slides',
      'One finished video, made from photos',
      'The promise: find it, test it, tag it',
    ],
    steps: [
      { title: 'Research', text: 'Read official advice on frozen pipes, leaks and plumbing ads in Illinois.' },
      { title: 'Plan', text: 'Match topics to moving in, the first freeze and Thanksgiving.' },
      { title: 'Create', text: 'Write the captions and scripts, then design around the tile grid and red tag.' },
      { title: 'Approve', text: 'A licensed plumber would check every tip before scheduling.' },
    ],
    beforeAfter: [
      { before: '"24/7 emergency service"', after: 'What to do in the first five minutes' },
      { before: 'Posting about a freeze after it happens', after: 'A checklist before the first one' },
      { before: 'Ten tips in one post', after: 'One job for this weekend' },
      { before: 'A slogan', after: 'A red tag the customer keeps' },
    ],
    photoPosts: [
      shot('tann-find-the-shutoff', 864, 1080, 'Couple in a new home with a red tag that reads: Main water shutoff', 'For people who just got the keys.'),
      shot('tann-find-test-tag', 864, 1080, 'Smiling tradesperson with two wrenches. Three boxes: Find, Test, Tag', 'The company’s promise in three words.'),
      shot('tann-where-to-look', 864, 1080, 'Tradesperson with a toolbox beside three places to look for the shutoff', 'Three places to look.'),
      shot('tann-bring-in-the-hose', 864, 1080, 'Person watering a lawn. Last spray. Then the hose comes off', 'A quick job before the first freeze.'),
      shot('tann-leave-it-at-55', 864, 1080, 'Couple in winter hats above a large 55-degree sign', 'A travel reminder with one number to remember.'),
      shot('tann-holiday-sink', 864, 1080, 'Family cooking together. Big dinner, one sink, with rules for grease, plates, peels and wipes', 'Four sink rules for Thanksgiving.'),
      shot('tann-old-house', 864, 1080, 'Couple unpacking in an attic room above four questions about an old house', 'Questions that start a conversation.'),
      shot('tann-cold-night', 864, 1080, 'Hands at a kitchen sink. Open, drip, warm', 'Three words for a very cold night.'),
      shot('tann-one-drip', 864, 1080, 'Hand under a running faucet. Drip, drip, 3,000 gallons', 'Backup post: why a small drip matters.'),
      shot('tann-bill-went-up', 864, 1080, 'Worried woman on the phone above a two-hour water meter test', 'Backup post: a leak test anyone can try.'),
      shot('tann-your-first-visit', 864, 1080, 'Tradesperson at work beside the four steps of a first visit', 'Backup post: what happens on a first visit.'),
      shot('tann-customer-review-template', 864, 1080, 'Smiling man with a moving box behind a red tag with space for an approved review', 'A template. It stays blank until a real customer agrees.'),
    ],
    proofTitle: 'Carousels',
    proof: [
      shot('tann-carousel-1', 2096, 640, 'First four slides of a carousel: New keys. Old pipes.', '"New keys. Old pipes." Slides 1 to 4 of 6.'),
      shot('tann-carousel-2', 2096, 640, 'First four slides of a carousel: A pipe burst. Start here.', '"A pipe burst. Start here." Slides 1 to 4 of 6.'),
      shot('tann-carousel-3', 2096, 640, 'First four slides of a carousel: You have a winter coat. Do your pipes?', '"You have a winter coat. Do your pipes?" Slides 1 to 4 of 6.'),
      shot('tann-carousel-4', 2096, 640, 'First four slides of a carousel: What your sink hopes you’ll skip', '"What your sink hopes you’ll skip." Slides 1 to 4 of 6.'),
    ],
    testing: {
      summary: 'The freeze and leak tips came from the American Red Cross, NC State Extension and the EPA. The drain and burst-pipe tips are general advice. A licensed plumber would need to approve all of it before real use.',
      fixes: [
        'Every graphic has space for the license number, because Illinois requires it in plumbing ads',
        'Shutoff tips tell people to stop if the valve is stiff or rusty',
        'No review was invented. The review graphic is a template',
        'Photos are free-license stock and say so on the graphic. A real company would use its own team and jobs, with permission',
        'I read one local company’s home page and search summaries for two others. Their social posts, ads and reviews were not checked',
      ],
    },
    benefits: [
      { title: 'Known before the emergency', text: 'People have already seen your name and saved your tips.' },
      { title: 'Easy to recognize', text: 'The same red tag appears in the posts and in the customer’s home.' },
      { title: 'Planned around the weather', text: 'Freeze tips go out before the cold arrives.' },
      { title: 'A pace you can keep', text: 'Five posts a week, with four backups ready.' },
    ],
    human: 'Your licensed plumber approves every tip and decides whether a valve is safe to test.',
  },
  {
    slug: 'freeze-emergency-guide',
    cat: 'planning',
    problem: 'Be ready for a cold snap',
    title: 'Freeze & Emergency Guide',
    outcome: 'What the team says and does when a pipe bursts or a hard freeze is coming.',
    kind: 'sample',
    business: 'Tannerbrook Plumbing',
    industry: 'Plumbing · Rockford, Illinois',
    tools: [SHEETS, IGYT, CLAUDE],
    card: { src: at('tann-replies'), position: '0% 0%' },
    hero: shot('tann-replies', 1600, 1019, 'Table of urgent messages, such as water coming in, a frozen pipe and a gas smell, with what to do for each', 'Four urgent messages and what to do with each one.'),
    summary:
      'When water is coming in, a slow or careless reply can make things worse. I wrote a guide that gives the team safe first words, tells them who to call and plans the posts for a hard freeze.',
    stats: [
      { value: '9', label: 'Reply situations covered' },
      { value: '4', label: 'Stages in the cold-snap plan' },
      { value: '5', label: 'Steps in the find, test and tag routine' },
      { value: '3', label: 'Escalation levels' },
    ],
    fitFor: ['Plumbing and HVAC companies that take emergency calls', 'Offices where one person answers everything', 'Companies in areas with hard freezes'],
    pains: [
      { title: 'Urgent messages look like any other', text: 'A flooded basement can sit below a question about prices.' },
      { title: 'Unsafe advice spreads fast', text: 'Someone suggests a flame for a frozen pipe, and others copy it.' },
      { title: 'Everyone calls at once', text: 'One very cold night can fill the phone line.' },
      { title: 'Posts at the wrong time', text: 'A scheduled joke goes live while customers are mopping up water.' },
    ],
    built: [
      'Replies for burst pipes, frozen pipes, gas smells and everyday questions',
      'A plan for before, during and after a hard freeze',
      'A find, test and tag routine that says when to stop',
      'A red tag log, so the promise can be checked',
      'A table of who writes, approves and answers',
    ],
    steps: [
      { title: 'Two days before', text: 'Share the cold-night tips again and check who is on call.' },
      { title: 'The day before', text: 'Pin the burst-pipe steps and test the emergency number.' },
      { title: 'During', text: 'Post honest wait times. Pause jokes and offers.' },
      { title: 'After', text: 'Share what to check next, once the plumber approves it.' },
    ],
    beforeAfter: [
      { before: '"Please call our office"', after: '"Turn off the main water shutoff now, if you can do it safely"' },
      { before: '"Try a torch on it"', after: '"Never use a flame to thaw a pipe"' },
      { before: 'Forcing an old valve', after: 'Look first, and stop if it is stiff' },
      { before: 'Hoping the team remembers', after: 'A log with one row for each visit' },
    ],
    proof: [
      shot('tann-plan', 1600, 1019, 'Table of five content pillars and how many November posts each one has', 'Five pillars, each with a clear job.'),
      shot('tann-carousel-2', 2096, 640, 'First four slides of the burst-pipe carousel', 'The post that gets pinned before a freeze.'),
    ],
    testing: {
      summary: 'I compared the freeze steps with advice from the American Red Cross. The owner, a licensed plumber and an adviser would need to review the guide before real use.',
      fixes: [
        'Gas smells get their own reply: leave first, then call 911 or the utility',
        'Every burst-pipe reply warns about water near electricity',
        'The valve is tested only with the homeowner’s OK',
        'Post times allow for the clock change on November 7',
      ],
    },
    benefits: [
      { title: 'Safer first replies', text: 'The team doesn’t have to think of the words under pressure.' },
      { title: 'Ready for the weather', text: 'Everyone knows what to post and who is on call.' },
      { title: 'A promise you can check', text: 'The log shows which homes have a red tag.' },
      { title: 'Easy to hand over', text: 'A new office team member can follow the same steps.' },
    ],
    human: 'Emergency decisions, repairs and valve tests stay with your licensed plumbers.',
  },
  {
    slug: 'red-tag-report',
    cat: 'planning',
    problem: 'Check the promise',
    title: 'Red Tag Report',
    outcome: 'A monthly report that counts what the team did, not only what people viewed.',
    kind: 'sample',
    business: 'Tannerbrook Plumbing',
    industry: 'Plumbing · Rockford, Illinois',
    tools: [SHEETS, CLAUDE],
    card: { src: at('tann-report-1'), position: '0% 0%' },
    hero: shot('tann-report-1', 1200, 1553, 'First page of a sample report: 51 of 64 homes have a red tag, shown as a grid of 64 squares', 'Page 1. Every number is invented.'),
    summary:
      'The posts promise a red tag at every visit. This report checks whether that happened. It starts with one picture of all 64 visits, then covers the posts, the inquiries and the plan for December. All of its numbers are invented.',
    stats: [
      { value: '64', label: 'Squares on page 1, one for each sample visit' },
      { value: '3', label: 'Pages' },
      { value: '4', label: 'Actions for December, each with an owner' },
      { value: '0', label: 'Claims that posts caused sales' },
    ],
    fitFor: ['Owners who make a service promise in their ads', 'Companies with several plumbers or crews', 'Teams using both Instagram and YouTube'],
    pains: [
      { title: 'Promises nobody checks', text: 'The ad says "every visit," but no one counts.' },
      { title: 'Two platforms, two sets of numbers', text: 'Instagram and YouTube don’t measure everything the same way.' },
      { title: 'Gaps left out', text: 'Missing records disappear instead of being fixed.' },
    ],
    built: [
      'A picture of the month that takes seconds to read',
      'A weekly table of visits, tags, repairs and missing records',
      'Instagram and YouTube results explained separately where they differ',
      'A path from inquiry to booked visit',
      'A spreadsheet template for real monthly numbers',
    ],
    steps: [
      { title: 'Log', text: 'The plumber records each valve before closing the job.' },
      { title: 'Count', text: 'The spreadsheet adds up the tags and flags missing entries.' },
      { title: 'Explain', text: 'Say what happened, and what it may mean.' },
      { title: 'Decide', text: 'Choose the next steps and who will do them.' },
    ],
    beforeAfter: [
      { before: '"We got 41,000 views"', after: '"51 of 64 homes have a red tag"' },
      { before: 'Five missing records ignored', after: 'Five empty squares, and a fix for the job form' },
      { before: '"The posts brought in 12 jobs"', after: '"12 visits were booked. One month can’t prove why"' },
    ],
    proof: [
      shot('tann-report-2', 1200, 1553, 'Report page on social media results, inquiries and the posts people used, invented data', 'Page 2 covers the posts and inquiries. Sample data.'),
      shot('tann-report-3', 1200, 1553, 'Report page on what needs improvement and the plan for December, invented data', 'Page 3 shows the problems and the plan. Sample data.'),
    ],
    testing: {
      summary: 'The numbers were invented to show how I report. They are not results from a real company.',
      fixes: [
        'Marked every page as sample data',
        'The PDF and the spreadsheet use the same source numbers',
        'The weekly table checks that tags, repairs and missing records add up to all visits',
        'Added a section on what the report can’t prove',
      ],
    },
    benefits: [
      { title: 'One clear picture', text: 'You see the whole month on the first page.' },
      { title: 'Honest', text: 'Missing records are shown, not hidden.' },
      { title: 'Useful for your crew', text: 'It shows where the routine needs help.' },
      { title: 'Easy to repeat', text: 'The same template works every month.' },
    ],
    human: 'Your plumbers fill in the log. You decide what to do next.',
  },
  {
    slug: 'cleaning-company-launch',
    cat: 'content',
    problem: 'Open a new company',
    title: 'A Cleaning Company Launch',
    outcome: 'Five weeks of posts that introduce a new cleaning company and fill its first 40 spots.',
    kind: 'sample',
    business: 'Dovemere Home Cleaning',
    industry: 'House cleaning · Sun Prairie, Wisconsin',
    tools: [FBTT, SHEETS, CLAUDE],
    card: { src: at('dove-what-we-didnt-clean'), position: '50% 0%' },
    hero: shot('dove-what-we-didnt-clean', 864, 1080, 'Cleaner wiping a stove beside a card that lists what was cleaned today and what was not. We’ll tell you what we didn’t clean', 'The post that explains the counter card.'),
    summary:
      'A new company has no reviews to show. I gave this one something else: a card on the kitchen counter that lists what was cleaned, what wasn’t and why. The launch introduces the team, explains the card and opens the calendar the day after Labor Day.',
    stats: [
      { value: '20', label: 'Posts planned: 12 for Facebook and 8 for TikTok' },
      { value: '36', label: 'Finished graphics: 12 photo posts and 24 carousel slides' },
      { value: '8', label: 'Video scripts with shots, spoken lines and on-screen text' },
      { value: '20 s', label: 'Finished video about the card on the counter' },
    ],
    fitFor: ['New home service companies', 'Companies opening in a new city', 'Cleaning companies that want to sound friendly and clear'],
    pains: [
      { title: 'No reviews yet', text: 'People can’t check what other customers said, so they wait.' },
      { title: 'Strangers in the house', text: 'Customers want to know who is coming before they open the door.' },
      { title: '"What did I pay for?"', text: 'After a clean, it isn’t always clear what was done and what was skipped.' },
      { title: 'Only so many hours', text: 'Two cleaners can’t serve everyone in the first month.' },
    ],
    built: [
      'Audience research and a look at three local companies',
      'Five content pillars and a 20-post launch calendar',
      '20 captions and eight video scripts',
      '12 photo posts with real people. Four are ready backups',
      'Four carousels with 24 slides',
      'One finished video, made from photos',
      'The idea: a card that says what was and wasn’t cleaned',
    ],
    steps: [
      { title: 'Say hello', text: 'Eight posts about the name, the team and the card.' },
      { title: 'Fill the calendar', text: 'Prices and 40 open spots during back-to-school week.' },
      { title: 'Open', text: 'First homes, first visits and fast replies.' },
      { title: 'Settle in', text: 'Safety tips and the questions people feel shy about.' },
    ],
    beforeAfter: [
      { before: '"Book now" on the first day', after: '"Hello. We clean houses"' },
      { before: '"We clean everything"', after: '"We didn’t clean the oven. Here’s why"' },
      { before: '"Limited spots!"', after: '40 spots, because that is what two cleaners can do well' },
      { before: 'Making people feel bad about the mess', after: '"School starts. The floor can wait"' },
    ],
    photoPosts: [
      shot('dove-hello-sun-prairie', 864, 1080, 'Smiling cleaner in a dark shirt. Hello, Sun Prairie. We clean houses', 'The first post says who they are and when they open.'),
      shot('dove-first-clean', 864, 1080, 'Cleaner wiping a kitchen counter above a list of what a first clean includes', 'What is included, and what to ask for.'),
      shot('dove-floor-can-wait', 864, 1080, 'Parent helping a child with a backpack in the kitchen. School starts. The floor can wait', 'A kind word for a busy week.'),
      shot('dove-forty-homes', 864, 1080, 'Tired parent at a laptop while two children play. 40 homes. One month. Is yours one?', 'A clear limit and a clear date.'),
      shot('dove-we-are-open', 864, 1080, 'Smiling cleaner in a white apron. We’re open', 'Opening day.'),
      shot('dove-tell-us-about-the-dog', 864, 1080, 'Woman and her husky on a sofa. Tell us about the dog', 'An easy question that also helps the cleaners.'),
      shot('dove-dont-clean-first', 864, 1080, 'Parent working on a sofa with two children. Please don’t clean before we clean', 'A joke with a useful tip inside.'),
      shot('dove-your-two-cleaners', 864, 1080, 'Smiling cleaner in a white apron. You’ll know who’s coming', 'Backup post: names and photos before each visit.'),
      shot('dove-what-it-costs', 864, 1080, 'Person wiping a counter beside a price list with blank prices', 'Backup post: prices stay blank until the owner confirms them.'),
      shot('dove-join-the-crew', 864, 1080, 'Smiling cleaner with a spray bottle beside space for pay, hours and training', 'Backup post: a hiring ad that shows the pay.'),
      shot('dove-customer-review-template', 864, 1080, 'Family playing on a sofa above space for an approved customer review', 'A template. It stays blank until a real customer agrees.'),
    ],
    proofTitle: 'Carousels',
    proof: [
      shot('dove-carousel-1', 2096, 640, 'First four slides of a carousel: Before you let a cleaner in', '"Before you let a cleaner in." Slides 1 to 4 of 6.'),
      shot('dove-carousel-2', 2096, 640, 'First four slides of a carousel: The 10-minute school-night reset', '"The 10-minute school-night reset." Slides 1 to 4 of 6.'),
      shot('dove-carousel-3', 2096, 640, 'First four slides of a carousel: We’re coming over. Here’s the plan', '"We’re coming over. Here’s the plan." Slides 1 to 4 of 6.'),
      shot('dove-carousel-4', 2096, 640, 'First four slides of a carousel: Never mix these under the sink', '"Never mix these under the sink." Slides 1 to 4 of 6.'),
    ],
    testing: {
      summary: 'The bleach safety tips came from the CDC. What a first clean includes and the 10-minute reset are my own sample ideas. A real owner would need to approve all of it.',
      fixes: [
        'No "insured" or "bonded" claims, because an owner would need to show the documents first',
        'The safety post has no jokes in it',
        'No review was invented. The review graphic is a template',
        'Photos are free-license stock and say so on the graphic. I covered another company’s logo on one shirt',
        'I read listing pages for three local companies. Their own websites, posts and reviews were not checked',
      ],
    },
    benefits: [
      { title: 'Known by opening day', text: 'People have already seen your name, your team and your prices.' },
      { title: 'Something to show', text: 'The counter card gives you proof of care before you have reviews.' },
      { title: 'A calendar you can handle', text: 'The posts stop at the number of homes your team can clean well.' },
      { title: 'Friendly, not pushy', text: 'Only three of the 20 posts ask for a booking directly.' },
    ],
    human: 'You confirm the services, prices, insurance and opening date before anything is posted.',
  },
  {
    slug: 'opening-week-plan',
    cat: 'planning',
    problem: 'Get ready to open',
    title: 'Opening Week Plan & Reply Guide',
    outcome: 'What to check, post and say in the week a new company opens.',
    kind: 'sample',
    business: 'Dovemere Home Cleaning',
    industry: 'House cleaning · Sun Prairie, Wisconsin',
    tools: [SHEETS, FBTT, CLAUDE],
    card: { src: at('dove-replies'), position: '0% 0%' },
    hero: shot('dove-replies', 1600, 1019, 'Table of four messages, such as a posted door code and a missed spot, with what to do for each', 'Four messages that need care, and what to do with each one.'),
    summary:
      'Opening week is busy, and small mistakes are easy to make. I wrote a day-by-day plan, a checklist to finish before the date is announced and a reply guide that protects customers’ homes and privacy.',
    stats: [
      { value: '10', label: 'Reply situations covered' },
      { value: '9', label: 'Checks before the date is announced' },
      { value: '7', label: 'Days planned in opening week' },
      { value: '3', label: 'Escalation levels' },
    ],
    fitFor: ['Companies about to open or add a new location', 'Teams that work inside people’s homes', 'Owners who answer messages between jobs'],
    pains: [
      { title: 'Announced too early', text: 'The date is public, but the booking link doesn’t work yet.' },
      { title: 'Private details in public', text: 'A customer types a door code in the comments to be helpful.' },
      { title: 'Broken or missing items', text: 'A careless public reply can make a hard moment worse.' },
      { title: 'A date that moves', text: 'Scheduled posts keep saying "We’re open" when you aren’t.' },
    ],
    built: [
      'An opening checklist with an owner for every line',
      'A plan for each day of opening week, with a backup post',
      'Replies for bookings, prices, damage, privacy and safety',
      'Five steps for filling in the counter card',
      'A log for the first 40 homes',
    ],
    steps: [
      { title: 'Check', text: 'Finish all nine checks before the date goes public.' },
      { title: 'Test', text: 'Try the booking link on two phones.' },
      { title: 'Open', text: 'Post, answer the phone and update the open spots.' },
      { title: 'Review', text: 'Look at the week together and fix what was slow.' },
    ],
    beforeAfter: [
      { before: 'A door code left in the comments', after: 'Hidden right away, then a private call' },
      { before: '"That wasn’t us"', after: '"I’m sorry. The owner will call you today"' },
      { before: 'Posting a customer’s kitchen without asking', after: 'Written permission first, or a backup post' },
      { before: 'Hoping the card was left', after: 'A "Card left" box for every visit' },
    ],
    proof: [
      shot('dove-plan', 1600, 1019, 'Table of four launch phases with dates, number of posts and the job of each phase', 'Four phases, each with a clear job.'),
      shot('dove-carousel-3', 2096, 640, 'First four slides of the first-visit carousel', 'The post that explains the first visit.'),
    ],
    testing: {
      summary: 'I checked the bleach advice against the CDC. The owner and an adviser would need to review the guide before real use.',
      fixes: [
        'If someone feels ill after mixing cleaners, the first words are to get to fresh air and call for help',
        'Entry details are shared by phone only',
        'Accusations of theft go straight to the owner, with no public reply',
        'If the date moves, booked customers get a phone call before the new date is posted',
      ],
    },
    benefits: [
      { title: 'A calmer first week', text: 'Everyone knows what happens each day.' },
      { title: 'Safer homes', text: 'Addresses and codes stay out of the comments.' },
      { title: 'A plan for delays', text: 'You know what to stop and who to call.' },
      { title: 'Easy to use again', text: 'The same plan works for your next location.' },
    ],
    human: 'The owner handles damage, missing items and anything about safety.',
  },
  {
    slug: 'first-40-homes-report',
    cat: 'planning',
    problem: 'See who came back',
    title: 'First 40 Homes Report',
    outcome: 'A launch report that follows customers from the first message to a second booking.',
    kind: 'sample',
    business: 'Dovemere Home Cleaning',
    industry: 'House cleaning · Sun Prairie, Wisconsin',
    tools: [SHEETS, CLAUDE],
    card: { src: at('dove-report-1'), position: '0% 0%' },
    hero: shot('dove-report-1', 1200, 1553, 'First page of a sample report: 26 of 40 homes cleaned and 15 booked again, shown as 40 circles', 'Page 1. Every number is invented.'),
    summary:
      'Views feel good in a launch, but a new company needs customers who come back. This report shows all 40 spots in one picture, where each first customer came from and who booked again. All of its numbers are invented.',
    stats: [
      { value: '40', label: 'Circles on page 1, one for each open spot' },
      { value: '3', label: 'Pages' },
      { value: '4', label: 'Actions for October, each with an owner' },
      { value: '0', label: 'Claims that posts caused sales' },
    ],
    fitFor: ['New companies and new locations', 'Services that depend on repeat visits', 'Owners choosing between two platforms'],
    pains: [
      { title: 'Views hide the real story', text: 'The most-watched platform may not bring the most customers.' },
      { title: 'Nobody asks who came back', text: 'A first visit is counted, but the second one isn’t.' },
      { title: 'Empty spots left out', text: 'Reports celebrate the bookings and skip the gaps.' },
    ],
    built: [
      'A picture of all 40 spots that takes seconds to read',
      'A table of where first customers came from',
      'Views, first cleans and job applications for each platform',
      'A weekly count of counter cards',
      'A spreadsheet template for real numbers',
    ],
    steps: [
      { title: 'Ask', text: 'Every new customer is asked how they found the company.' },
      { title: 'Log', text: 'One row for each home, including whether a card was left.' },
      { title: 'Compare', text: 'Put views next to first cleans and second bookings.' },
      { title: 'Decide', text: 'Choose the next steps and who will do them.' },
    ],
    beforeAfter: [
      { before: '"TikTok got 53,500 views"', after: '"TikTok brought three first cleans and six job applications"' },
      { before: '14 open spots left out', after: '14 dotted circles on page 1' },
      { before: '"The launch worked"', after: '"15 of 26 customers booked again. Seven haven’t decided"' },
    ],
    proof: [
      shot('dove-report-2', 1200, 1553, 'Report page on where customers came from, platforms and popular posts, invented data', 'Page 2 compares views with bookings. Sample data.'),
      shot('dove-report-3', 1200, 1553, 'Report page on what needs improvement and the plan for October, invented data', 'Page 3 shows the problems and the plan. Sample data.'),
    ],
    testing: {
      summary: 'The numbers were invented to show how I report. They are not results from a real company.',
      fixes: [
        'Marked every page as sample data',
        'The PDF and the spreadsheet use the same source numbers',
        'Booked again, undecided and one-time customers add up to all 26 first cleans',
        'Added a section on what the report can’t prove',
      ],
    },
    benefits: [
      { title: 'One clear picture', text: 'You see what is full and what is open on the first page.' },
      { title: 'Better choices', text: 'You know what each platform is good for.' },
      { title: 'Honest', text: 'Open spots and missing cards are shown, not hidden.' },
      { title: 'Easy to repeat', text: 'The same template works after the launch.' },
    ],
    human: 'Your team fills in the log. You decide what to do next.',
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
