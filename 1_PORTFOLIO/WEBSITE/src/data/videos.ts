/** The home service samples and client videos for /videos. Chapter times are in seconds. */
export type Chapter = { t: number; label: string }
export type VideoNote = { title: string; body?: string; points?: string[] }
export type Walkthrough = {
  id: string
  kind: 'sample' | 'client'
  title: string
  length: string
  youtubeId?: string
  src?: string
  poster?: string
  summary: string
  chapters: Chapter[]
  notes: VideoNote[]
}

export const WALKTHROUGHS: Walkthrough[] = [
  {
    id: 'your-ac-is-talking',
    kind: 'sample',
    title: 'Your AC Is Talking',
    length: '24 s',
    src: '/video/lark-ac-talking.mp4',
    poster: '/images/work/lark-video.jpg',
    summary: 'Three signs that an air conditioner needs a professional, in 24 seconds. I made it for Larkstead Heating & Air, a fictional company, to show what your company could post.',
    chapters: [
      { t: 0, label: 'Is your AC trying to tell you something?' },
      { t: 3.3, label: 'Sign 1: Uneven rooms' },
      { t: 7.3, label: 'Sign 2: More noise' },
      { t: 10.9, label: 'Sign 3: Bills and repairs' },
      { t: 15.1, label: 'Ask a pro to look' },
      { t: 18.5, label: 'See the photo first' },
    ],
    notes: [
      { title: 'The goal', body: 'Help homeowners notice a problem early, and give them one thing to ask any contractor for.' },
      { title: 'What I made', points: ['Script, layout and motion', 'Original music and camera sounds', 'AI voiceover'] },
      { title: 'Checked facts', body: 'The signs come from ENERGY STAR. The people are in stock photos. A licensed technician would approve the video before a real company posts it.' },
    ],
  },
  {
    id: 'wheres-your-shutoff',
    kind: 'sample',
    title: 'Where’s Your Shutoff?',
    length: '24 s',
    src: '/video/tann-shutoff.mp4',
    poster: '/images/work/tann-video.jpg',
    summary: 'How to find, test and tag the main water shutoff, in 24 seconds. I made it for Tannerbrook Plumbing, a fictional company, to help new homeowners before an emergency.',
    chapters: [
      { t: 0, label: 'Water’s pouring in' },
      { t: 3.9, label: 'Step 1: Look where the line enters' },
      { t: 9.6, label: 'Step 2: Turn it off and check' },
      { t: 14.6, label: 'Step 3: Don’t force it' },
      { t: 18.2, label: 'Step 4: Hang a red tag' },
    ],
    notes: [
      { title: 'The goal', body: 'Teach one useful skill, and tell people when to stop and call a plumber.' },
      { title: 'What I made', points: ['Script, layout and motion', 'A tile flip between scenes', 'Original music, sounds and AI voiceover'] },
      { title: 'Before real use', body: 'The people are in stock photos. A licensed plumber would need to approve the steps before a real company posts it.' },
    ],
  },
  {
    id: 'card-on-your-counter',
    kind: 'sample',
    title: 'The Card on Your Counter',
    length: '20 s',
    src: '/video/dove-card.mp4',
    poster: '/images/work/dove-video.jpg',
    summary: 'Why a cleaner should tell you what they didn’t clean, in 20 seconds. I made it for Dovemere Home Cleaning, a fictional company that is about to open.',
    chapters: [
      { t: 0, label: 'Somebody cleaned. But what?' },
      { t: 3.9, label: 'A card on the counter' },
      { t: 8.2, label: 'What we cleaned' },
      { t: 11.5, label: 'What we didn’t' },
      { t: 14.8, label: 'Stop checking. Sit down' },
    ],
    notes: [
      { title: 'The goal', body: 'Give a new company something clear to show before it has any reviews.' },
      { title: 'What I made', points: ['Script, layout and motion', 'A cloth wipe that changes each scene', 'Original music, sounds and AI voiceover'] },
      { title: 'Before real use', body: 'The people are in stock photos. A real company would film its own team and leave a card at every visit, so the promise is true.' },
    ],
  },
  {
    id: 'keep-your-receipts',
    kind: 'client',
    title: 'Keep Your Receipts',
    length: '34 s',
    src: '/video/clear-financials-receipts.mp4',
    poster: '/images/work/cf-receipts.jpg',
    summary: 'A vertical video for Clear Financials Bookkeeping. It starts with a shoebox full of receipts, then gives business owners four simple steps they can use the same day.',
    chapters: [
      { t: 0, label: 'Still in a shoebox?' },
      { t: 3, label: 'A smarter way' },
      { t: 5, label: 'Step 1: Snap it' },
      { t: 9, label: 'Step 2: Attach it' },
      { t: 15, label: 'Step 3: Note what it was for' },
      { t: 19, label: 'Step 4: Store it digitally' },
      { t: 24, label: 'Smoother tax time' },
      { t: 31, label: 'The four steps again' },
    ],
    notes: [
      { title: 'The goal', body: 'Teach one useful habit without selling anything.' },
      { title: 'What I made', points: ['Script and storyboard', 'Motion graphics in the brand colors', 'AI voiceover, music and highlighted key words'] },
      { title: 'Why it works on a phone', body: 'Each scene shows one step, with large text and nothing important near the edges.' },
    ],
  },
  {
    id: 'biggest-challenge',
    kind: 'client',
    title: 'What’s Your Biggest Challenge?',
    length: '1 min 4 s',
    src: '/video/gmg-challenge-poll.mp4',
    poster: '/images/work/gmg-poll.jpg',
    summary: 'A Saturday poll for Global Marketing Group. Business owners choose A, B or C, so joining the conversation takes one letter.',
    chapters: [
      { t: 0, label: 'The question' },
      { t: 5, label: 'Three answers to choose from' },
      { t: 12, label: 'A: Marketing' },
      { t: 20, label: 'B: Operations' },
      { t: 28, label: 'C: Lead management' },
      { t: 36, label: 'Quick tip: track it for one week' },
      { t: 47, label: 'What a reply looks like' },
      { t: 56, label: 'Which one is yours?' },
    ],
    notes: [
      { title: 'The goal', body: 'Give people an easy reason to comment.' },
      { title: 'What I made', points: ['Script and storyboard', 'A scene for each answer', 'AI voiceover, music and sound'] },
      { title: 'More than a poll', body: 'Viewers who are not sure get a simple way to find their answer. The votes and comments shown are examples.' },
    ],
  },
  {
    id: 'close-the-books',
    kind: 'client',
    title: 'Ready to Close the Books on 2026?',
    length: '50 s',
    src: '/video/gmg-close-the-books.mp4',
    poster: '/images/work/gmg-books.jpg',
    summary: 'A year-end video for Global Marketing Group that turns a big job into four steps.',
    chapters: [
      { t: 0, label: 'Ready to close the books?' },
      { t: 7, label: 'What it means' },
      { t: 13, label: 'Step 1: Match your bank' },
      { t: 21, label: 'Step 2: Sort your receipts' },
      { t: 29, label: 'Step 3: List what’s unpaid' },
      { t: 36, label: 'Step 4: Lock the year' },
      { t: 43, label: 'Start January with clean books' },
    ],
    notes: [
      { title: 'The goal', body: 'Post something useful at the moment people need it.' },
      { title: 'What I made', points: ['Video cover, script and storyboard', 'Animated steps with a progress bar', 'AI voiceover, music and sound'] },
      { title: 'Easy to follow', body: 'Every step looks different, and the last screen repeats all four. The amounts shown are examples.' },
    ],
  },
]
