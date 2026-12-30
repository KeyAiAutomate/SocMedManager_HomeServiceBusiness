/** Your identity: name, photo, socials, email and the Home headline. */
import { Briefcase, VideoCamera, Clock, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

/** A proof fact on the phone's Home: a glyph, a short value, a caption. */
export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  handle: string
  /** Short role line under the handle on phones. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  /** Tooltip / screen-reader label on the verified tick next to your name. */
  verifiedLabel: string
  email: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  /** The About page and the About cards use their own photo, separate from
   *  the main profile picture above. Transparent cutouts look best. */
  about: {
    /** Full-length portrait on the About page. */
    photoSrc: string
    photoAlt: string
    /** 3:4 crops for the fanned photos on the Home About card. */
    fanSrcs: string[]
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Keybird N. Evasco',
  firstName: 'Keybird',
  handle: 'keformywork@gmail.com',
  role: 'Home Service Social Media Manager',
  avatarSrc: '/images/profile/profile-avatar.png',
  verifiedLabel: 'Home Service Social Media Manager',
  email: 'keformywork@gmail.com',
  location: 'Based in the Philippines',
  // Pick any icon from https://phosphoricons.com and import it above.
  stats: [
    { value: '2 yrs', label: 'In business operations', Icon: Briefcase },
    { value: '30', label: 'Client videos made', Icon: VideoCamera },
    { value: 'GMT+8', label: 'Covers US hours', Icon: Clock },
  ],
  // The intro types this line, then flies it into the Home headline.
  // Keep it short: two halves, 5-8 words total.
  displayName: { line1: 'Social media', line2: 'for home services.' },
  hero: {
    body: 'I’m Keybird, a virtual assistant for home service businesses. I plan, write and design posts and videos that show your work and answer homeowners’ questions, so your team can stay on the job.',
    portraitSrc: '/images/profile/profile.png',
    portraitAlt: 'Portrait of Keybird N. Evasco',
  },
  about: {
    photoSrc: '/images/profile/about.png',
    photoAlt: 'Portrait of Keybird N. Evasco',
    fanSrcs: [
      '/images/profile/about-bust.png',
      '/images/profile/about.png',
      '/images/profile/about-head.png',
    ],
  },
  socials: [
    { label: 'Facebook profile', href: 'https://www.facebook.com/profile.php?id=61590681716735', iconPath: '/icons/facebook.svg' },
    { label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/keybird-evasco-3820602b0/', iconPath: '/icons/linkedin.svg' },
    // wa.me needs the international form: 0951... becomes 63951...
    { label: 'WhatsApp chat', href: 'https://wa.me/639514668141', iconPath: '/icons/whatsapp.svg' },
    { label: 'Slack profile', href: 'https://sunnydaystays.slack.com/team/U09D45SRD1D', iconPath: '/icons/slack.svg' },
  ],
}
