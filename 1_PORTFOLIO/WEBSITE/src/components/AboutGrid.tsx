import type { CSSProperties } from 'react'
import { Briefcase, MapPin } from '@/components/slab'
import { profile } from '@/data/profile'

/**
 * AboutGrid - the About view as a fixed viewport.
 *
 * One glass sheet, two columns: who you are on the left, the illustration
 * on the right. Sized to the panel, so nothing here scrolls.
 *
 * The left column is a ladder, not a paragraph block: one display statement,
 * one line of context, then the four things you do - each carrying the marks
 * of the tools it is built with. The tools are the proof, so they are the
 * visual. Swap the marks below for your own (any square SVG/PNG in public/).
 */

const SHEETS = { src: '/icons/tools/google-sheets.svg', name: 'Google Sheets' }
const GCALENDAR = { src: '/icons/tools/google-calendar.svg', name: 'Google Calendar' }
const META = { src: '/icons/tools/meta.svg', name: 'Meta Business Suite' }
const CANVA = { src: '/icons/tools/canva.svg', name: 'Canva' }
const CLAUDE = { src: '/icons/ai/claude-color.svg', name: 'Claude' }
const DRIVE = { src: '/icons/googleworkspace.svg', name: 'Google Workspace' }

type Capability = {
  index: string
  title: string
  marks: { src: string; name: string }[]
}

const CAPABILITIES: Capability[] = [
  { index: '01', title: 'Planning & Calendars', marks: [SHEETS, GCALENDAR, DRIVE] },
  { index: '02', title: 'Captions & Graphics', marks: [CANVA, CLAUDE] },
  { index: '03', title: 'Short Videos', marks: [CLAUDE, META] },
  { index: '04', title: 'Replies & Reports', marks: [META, SHEETS] },
]

export default function AboutGrid() {

  return (
    <section className="pgrid agrid" aria-labelledby="about-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">About</span>
        <h1 className="pgrid__title" id="about-title">
          {`Hi, I’m ${profile.firstName}.`}
        </h1>
        <p className="pgrid__lede">
          I’m a Home Service Social Media Manager and virtual assistant. I turn your jobs and your customers’ questions into posts homeowners can understand.
        </p>
      </header>

      <div className="home__glass agrid__glass">
        <div className="agrid__copy">
          <p className="agrid__lead">
            Your team should be on the job.
            <span> I’ll look after the posts.</span>
          </p>

          <dl className="agrid__who">
            <div>
              <dt>Who I am</dt>
              <dd><strong>Keybird Evasco, Home Service Social Media Manager.</strong> I spent 2 years supporting businesses day to day and made 30 short videos for two clients.</dd>
            </div>
            <div>
              <dt>What I do</dt>
              <dd><strong>I plan, write, design and report.</strong> You get posts, videos and ready replies, and you approve them first.</dd>
            </div>
            <div>
              <dt>Who I help</dt>
              <dd><strong>Home service businesses with a busy office.</strong> I built three sample projects for this niche: HVAC, plumbing and cleaning. My past clients were in bookkeeping and marketing. I haven’t managed a home service company’s pages yet, so I’m happy to start small.</dd>
            </div>
          </dl>

          <ul className="agrid__caps" role="list">
            {CAPABILITIES.map((c) => (
              <li key={c.index} className="agrid__cap">
                <span className="agrid__cap-marks">
                  {c.marks.map((m, i) => (
                    <span
                      key={m.name}
                      className="agrid__mark"
                      style={{ '--i': c.marks.length - i } as CSSProperties}
                    >
                      <img src={m.src} alt={m.name} loading="lazy" decoding="async" />
                    </span>
                  ))}
                </span>
                <span className="agrid__cap-title">{c.title}</span>
                <span className="agrid__cap-index" aria-hidden="true">
                  {c.index}
                </span>
              </li>
            ))}
          </ul>

          {/* One plate, two cells sharing a mark / title / meta anatomy. */}
          <div className="agrid__bar">
            <span className="agrid__cell">
              <span className="agrid__cell-mark">
                <Briefcase size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">2 years in operations</span>
                <span className="agrid__cell-meta">Business support</span>
              </span>
            </span>

            <span className="agrid__cell">
              <span className="agrid__cell-mark">
                <MapPin size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">{profile.location}</span>
                <span className="agrid__cell-meta">GMT +8 • US hours</span>
              </span>
            </span>

          </div>
        </div>

        <div className="agrid__portrait">
          <img
            src={profile.about.photoSrc}
            alt={profile.about.photoAlt}
            loading="eager"
            decoding="async"
            width={400}
            height={400}
          />
        </div>
      </div>
    </section>
  )
}
